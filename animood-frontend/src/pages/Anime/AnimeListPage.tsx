import { useInfiniteQuery } from '@tanstack/react-query';
import { AnimeService, type AnimeResource } from '../../api';
import { useTranslation } from 'react-i18next';
import { useState, useEffect, useRef } from 'react';
import { useDebounce } from 'use-debounce';
import PageHeader from '@/components/PageHeader';
import { Input } from '@/components/ui/input';
import AnimeFilters from '@/components/AnimeFilters';
import AnimeGrid from '@/components/AnimeGrid';
import AnimeSkeletonGrid from '@/components/AnimeSkeletonGrid';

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
    queryKey: ['animeList', debouncedSearch, status, rating, order],
    queryFn: async ({ pageParam = 0 }) => {
      return AnimeService.getAnimeList(pageParam, 24, debouncedSearch, status, rating, undefined, order);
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
        <PageHeader title={t('anime.library_title')} description={t('anime.library_description')} />

        <div className="mt-6 max-w-lg">
          <Input
            placeholder={t('anime.search_placeholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-white/10 border-white/20 text-white placeholder-white/50"
          />
        </div>

        <AnimeFilters
          status={status}
          rating={rating}
          order={order}
          setStatus={setStatus}
          setRating={setRating}
          setOrder={setOrder}
        />

        {isLoading && <AnimeSkeletonGrid />}

        {!isLoading && animeList.length === 0 && (
          <div className="text-center py-8 text-lg text-muted-foreground">{t('anime.no_anime_found')}</div>
        )}

        {!isLoading && animeList.length > 0 && <AnimeGrid animeList={animeList} />}

        <div ref={observerElem} className="h-1" />

        {isFetchingNextPage && (
          <div className="flex justify-center mt-4">
            <div className="text-white animate-pulse">{t('pagination.loading')}</div>
          </div>
        )}
      </div>
    </div>
  );
}
