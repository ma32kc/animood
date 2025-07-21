import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { toast } from 'sonner'
import PageHeader from '@/components/PageHeader'
import { cn } from '@/lib/utils'
import {
  AuthenticationService,
  CustomizationService,
  type CustomizationItemResource,
  type UserResource,
} from '@/api'
import { useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

const categories = ['avatar', 'frame', 'cover', 'sticker', 'status', 'skin'] as const

export default function CustomizationShopPage() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()

  const [pendingItem, setPendingItem] = useState<CustomizationItemResource | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const { data: me } = useQuery<UserResource>({
    queryKey: ['me'],
    queryFn: () => AuthenticationService.getCurrentUser(),
  })

  const { data, isLoading, error } = useQuery({
    queryKey: ['customizations'],
    queryFn: () => CustomizationService.getCustomizationItems(),
  })

  const mutation = useMutation({
    mutationFn: (id: number) =>
      CustomizationService.selectCustomizationItem({ customization_item_id: id }),
    onSuccess: (updatedItem) => {
      toast.success('Готово!')
      setDialogOpen(false)

      // 1. Обновляем список кастомизаций
      queryClient.setQueryData(['customizations'], (oldData: typeof data) => {
        if (!oldData) return oldData

        return Object.fromEntries(
          Object.entries(oldData).map(([type, items]) => {
            // Для категории updatedItem.type — отмечаем и selected, и owned
            if (type === updatedItem.type) {
              return [
                type,
                items.map(item =>
                  item.id === updatedItem.id
                    ? { ...item, is_selected: true, owned: true }
                    : { ...item, is_selected: false }
                ),
              ]
            }
            // Для всех остальных типов — оставляем без изменений owned, is_selected сбрасываем
            return [
              type,
              items.map(item => ({ ...item, is_selected: false })),
            ]
          })
        )
      })

      // 2. Обновляем баланс пользователя
      queryClient.setQueryData(['me'], (oldMe: UserResource | undefined) =>
        oldMe
          ? { ...oldMe, balance: oldMe.balance - updatedItem.price }
          : oldMe
      )
    },

    onError: (err: any) => {
      toast.error(err?.response?.data?.message || 'Ошибка')
    },
  })

  const handleItemClick = (item: CustomizationItemResource) => {
    if (item.owned) {
      mutation.mutate(item.id)
    } else {
      setPendingItem(item)
      setDialogOpen(true)
    }
  }

  const confirmPurchase = () => {
    if (pendingItem) mutation.mutate(pendingItem.id)
  }

  const balance = me?.balance ?? 0

  return (
    <div>
      <PageHeader
        title="🎨 Магазин кастомизаций"
        description="Оформление профиля, статус, стикеры — выбери себе стиль!"
      />

      <div className="mt-2 text-sm text-indigo-300">
        💎 Баланс: {balance.toLocaleString('ru-RU')}
      </div>

      {error && <div className="text-red-500 mt-4">Ошибка загрузки данных</div>}
      {isLoading && <div className="text-neutral-400 mt-4">Загрузка...</div>}

      {data && (
        <Tabs defaultValue="avatar" className="mt-6">
          <TabsList className="flex flex-wrap gap-3 bg-transparent">
            {categories.map((type) => (
              <TabsTrigger
                key={type}
                value={type}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200',
                  'text-gray-300 border border-white/10 bg-white/5 backdrop-blur-sm',
                  'hover:bg-white/10 hover:text-white',
                  'data-[state=active]:bg-indigo-500 data-[state=active]:text-white data-[state=active]:shadow-sm data-[state=active]:border-indigo-400'
                )}
              >
                {t(`customization.types.${type}`, type)}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((type) => (
            <TabsContent key={type} value={type} className="mt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                {data[type]?.map((item) => (
                  <div
                    key={item.id}
                    className={cn(
                      'relative group rounded-xl overflow-hidden border border-white/10 backdrop-blur bg-white/5 p-2 transition-all hover:scale-[1.03]',
                      item.is_selected && 'ring-2 ring-indigo-500'
                    )}
                    onClick={() => handleItemClick(item)}
                    style={{ cursor: 'pointer' }}
                  >
                    {item.preview_url && (
                      <img
                        src={item.preview_url}
                        alt={item.name ?? ''}
                        className="w-full h-40 object-contain bg-black/20 rounded-md transition-transform group-hover:scale-105"
                      />
                    )}

                    <div className="mt-2 text-white space-y-1 px-1">
                      <div className="text-sm font-medium truncate">{item.name || 'Без названия'}</div>
                      <div className="text-xs text-neutral-400 capitalize">{item.type}</div>
                      {!item.owned && !item.is_selected && (
                        <div className="text-sm text-indigo-300">
                          {Number(item.price) === 0
                            ? 'Бесплатно'
                            : <>💎 {item.price}</>
                          }
                        </div>
                      )}
                    </div>

                    {item.is_selected
                      ? (
                        <div className="absolute top-2 right-2 bg-indigo-500 text-xs px-2 py-0.5 rounded-full text-white shadow">
                          ✅ Выбрано
                        </div>
                      )
                      : null
                    }

                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-gray-900 rounded-2xl p-6 max-w-sm mx-auto shadow-xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-white">
              Подтвердите покупку
            </DialogTitle>
          </DialogHeader>

          <div className="mt-4 text-sm text-white space-y-2">
            <p>
              Купить <strong className="font-medium">{pendingItem?.name}</strong> за{' '}
              <span className="text-indigo-300">💎 {pendingItem?.price}</span>?
            </p>
            <p className="text-neutral-400">
              После покупки останется:{' '}
              <strong className="text-white">
                💎 {(balance - (pendingItem?.price ?? 0)).toLocaleString('ru-RU')}
              </strong>
            </p>
          </div>

          <DialogFooter className="mt-6 flex justify-end space-x-3">
            <Button
              variant="ghost"
              onClick={() => setDialogOpen(false)}
              className="px-4 py-2 text-sm text-neutral-400 hover:bg-white/10"
            >
              Отмена
            </Button>
            <Button className="px-4 py-2 text-sm" onClick={confirmPurchase}>
              Подтвердить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  )
}
