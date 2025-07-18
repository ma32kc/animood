import { useTranslation } from 'react-i18next';

export default function AnimeSkeletonGrid() {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-8">
      {Array.from({ length: 12 }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-lg bg-gray-800/30 animate-pulse aspect-[3/4]"
          aria-label={t('loading.anime_card')}
        />
      ))}
    </div>
  );
}
