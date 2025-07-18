import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { PlusCircle } from 'lucide-react';
import { AnimeService, type AnimeResource } from '../../api';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next';

export default function AnimeDetailPage() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const animeId = Number(id);

  const { data: anime, isLoading, error } = useQuery<AnimeResource>({
    queryKey: ['animeDetail', animeId],
    queryFn: () => AnimeService.getAnimeDetails(animeId),
    enabled: !isNaN(animeId),
  });

  const getLocalizedTitle = (anime: AnimeResource) => {
    const lang = i18n.language;
    if (lang === 'ru-RU') return anime.title_ru || anime.title_en || anime.title;
    return anime.title_en || anime.title_ru || anime.title;
  };

  if (isLoading) return <p className="p-6 text-center text-muted">{t('anime.loading')}</p>;
  if (error || !anime) return <p className="p-6 text-center text-red-500">{t('anime.not_found')}</p>;

  return (
    <>
      {/* Атмосферный фон */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center blur-3xl brightness-50"
        style={{ backgroundImage: `url(${anime.image})` }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Card className="relative overflow-hidden rounded-3xl border border-gray-700 shadow-2xl bg-gray-900/90 backdrop-blur-md">
            <CardContent className="relative z-10 p-6 flex flex-col md:flex-row gap-8 rounded-3xl">
              
              {/* Картинка */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                className="flex-shrink-0 w-full md:w-1/3"
              >
                <img
                  src={anime.image || '/placeholder.jpg'}
                  alt={getLocalizedTitle(anime)}
                  className="w-full rounded-2xl object-cover shadow-2xl transition-transform duration-300 hover:scale-105"
                />
              </motion.div>

              {/* Текст */}
              <div className="flex-1 flex flex-col gap-6 text-gray-100">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                >
                  <h1 className="text-4xl font-extrabold tracking-tight text-white">{getLocalizedTitle(anime)}</h1>

                  {/* Теги через Badge с нормальным отступом */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {anime.status && (
                      <Badge variant="secondary">{anime.status}</Badge>
                    )}
                    {anime.rating && (
                      <Badge variant="secondary">{anime.rating}</Badge>
                    )}
                  </div>

                  <p className="text-sm text-neutral-400 italic mt-2">
                    {anime.title_en || '-'} / {anime.title_jp || '-'} / {anime.title_ru || '-'}
                  </p>
                </motion.div>

                {anime.description && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                    className="bg-gray-800/70 rounded-2xl p-4 text-gray-300 text-base leading-relaxed max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800"
                  >
                    <p>{anime.description}</p>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.6 }}
                  className="space-y-1 text-base"
                >
                  <p><strong className="text-sky-400 font-semibold">{t('anime.episodes')}:</strong> {anime.episodes ?? '—'}</p>
                  <p><strong className="text-sky-400 font-semibold">{t('anime.aired_on')}:</strong> {anime.aired_on || '—'}</p>
                  <p><strong className="text-sky-400 font-semibold">{t('anime.score')}:</strong> {anime.score || '—'}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                >
                  {/* Разделитель для связывания кнопки с остальным контентом */}
                  <div className="border-t border-gray-700/60 my-6"></div>

                  <Button
                    className="w-full md:w-auto bg-sky-600 hover:bg-sky-700 text-white shadow-md py-3 px-6 text-lg rounded-full transition-colors duration-300"
                    onClick={() => window.location.href = `/logs?anime_id=${animeId}`}
                  >
                    <PlusCircle className="mr-2 w-5 h-5" />
                    {t('anime.add_log')}
                  </Button>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
}
