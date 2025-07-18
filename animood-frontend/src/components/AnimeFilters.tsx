import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTranslation } from 'react-i18next';

interface AnimeFiltersProps {
  status?: string;
  rating?: string;
  order: string;
  setStatus: (val: string | undefined) => void;
  setRating: (val: string | undefined) => void;
  setOrder: (val: string) => void;
}

export default function AnimeFilters({
  status,
  rating,
  order,
  setStatus,
  setRating,
  setOrder,
}: AnimeFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="mt-6 flex flex-wrap gap-4">
      <Select value={status} onValueChange={(value) => setStatus(value === 'all' ? undefined : value)}>
        <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
          <SelectValue placeholder={t('anime.filter_status')} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t('anime.all')}</SelectItem>
          <SelectItem value="ongoing">{t('anime.status_ongoing')}</SelectItem>
          <SelectItem value="released">{t('anime.status_released')}</SelectItem>
        </SelectContent>
      </Select>

      <Select value={rating} onValueChange={(value) => setRating(value === 'all' ? undefined : value)}>
        <SelectTrigger className="w-32 bg-white/10 border-white/20 text-white">
          <SelectValue placeholder={t('anime.filter_rating')} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t('anime.all')}</SelectItem>
          <SelectItem value="G">G</SelectItem>
          <SelectItem value="PG-13">PG-13</SelectItem>
          <SelectItem value="R">R</SelectItem>
        </SelectContent>
      </Select>

      <Select value={order} onValueChange={setOrder}>
        <SelectTrigger className="w-44 bg-white/10 border-white/20 text-white">
          <SelectValue placeholder={t('anime.sort_order')} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="popularity">{t('anime.order_popularity')}</SelectItem>
          <SelectItem value="aired_on">{t('anime.order_aired_on')}</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
