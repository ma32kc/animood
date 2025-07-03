import { useInfiniteQuery } from '@tanstack/react-query';
import { AnimeService, type AnimeResource } from '../../api';
import { useTranslation } from 'react-i18next';
import { useState, useEffect, useRef } from 'react';
import { useDebounce } from 'use-debounce';
import PageHeader from '@/components/PageHeader';
import { Input } from '@/components/ui/input';
import AnimeCard from '@/components/AnimeCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function AnimeListPage() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [debouncedSearch] = useDebounce(search, 800);
  const observerElem = useRef<HTMLDivElement>(null);

  const [status, setStatus] = useState<string | undefined>();
  const [rating, setRating] = useState<string | undefined>();
  const [order, setOrder] = useState<string>('popularity');

  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [
      'animeList',
      debouncedSearch,
      status,
      rating,
      order,
    ],
    queryFn: async ({ pageParam = 0 }) => {
      return AnimeService.getAnimeList(
        pageParam,
        24,
        debouncedSearch,
        status,
        rating,
        undefined, // aired_from удалён
        order
      );
    },
    getNextPageParam: (lastPage) => {
      const nextOffset = lastPage.offset + lastPage.limit;
      return nextOffset < lastPage.total ? nextOffset : undefined;
    },
  });

  const animeList: AnimeResource[] = data?.pages.flatMap((page) => page.data) ?? [];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: '200px' }
    );

    const elem = observerElem.current;
    if (elem) observer.observe(elem);

    return () => {
      if (elem) observer.unobserve(elem);
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div>
      <div className="max-w-7xl mx-auto">
        <PageHeader
          title={t('anime.library_title')}
          description={t('anime.library_description')}
        />

        <div className="mt-6 max-w-lg">
          <Input
            placeholder={t('anime.search_placeholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-white/10 border-white/20 text-white placeholder-white/50"
          />
        </div>

        {/* Фильтры */}
        <div className="mt-6 flex flex-wrap gap-4">
          {/* Статус */}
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

          {/* Рейтинг */}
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

          {/* Сортировка */}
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

        {/* Аниме */}
        {isLoading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-8">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-lg bg-gray-800/30 animate-pulse aspect-[3/4]"
              />
            ))}
          </div>
        )}

        {!isLoading && animeList.length === 0 && (
          <div className="text-center py-8 text-lg text-muted-foreground">
            {t('anime.no_anime_found')}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-8">
          {animeList.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>

        <div ref={observerElem} className="h-1" />

        {isFetchingNextPage && (
          <div className="flex justify-center mt-4">
            <div className="text-white animate-pulse">
              {t('pagination.loading')}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
