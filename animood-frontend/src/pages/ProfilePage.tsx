import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { AuthenticationService, ProfileService } from '../api';
import PageHeader from '../components/PageHeader';
import { Card, CardContent } from '../components/ui/card';
import { Separator } from '@radix-ui/react-separator';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';
import AnimeGrid from '@/components/AnimeGrid';

export default function ProfilePage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => AuthenticationService.getCurrentUser(),
  });

  const { data: summaryData, isLoading: isLoadingSummary, refetch: refetchSummary } = useQuery({
    queryKey: ['profileSummary'],
    queryFn: () => ProfileService.getProfileSummary(),
    enabled: !!user,
  });

  const { data: emotionsStats, isLoading: isLoadingEmotions } = useQuery({
    queryKey: ['emotionsStats'],
    queryFn: () => ProfileService.getEmotionsStats(),
    enabled: !!user,
  });

  const { data: topAnime, isLoading: isLoadingTopAnime } = useQuery({
    queryKey: ['topAnime'],
    queryFn: () => ProfileService.getTopAnimeByMood(),
    enabled: !!user,
  });

  return (
    <div>
      <PageHeader
        title={t('profile.pageTitle')}
        description={t('profile.pageDescription')}
      />

      {user && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Card className="bg-gradient-to-br from-indigo-500/20 to-purple-700/10 backdrop-blur-md text-white border border-white/10">
            <CardContent className="p-6 flex items-center space-x-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-3xl font-bold shadow-lg">
                {user.name?.charAt(0).toUpperCase() || '?'}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <p className="text-neutral-300 text-sm sm:text-base">{user.email}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* AI Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
      >
        <Card className="mt-6 bg-white/5 backdrop-blur-md text-white border border-white/10">
          <CardContent className="p-6 space-y-3">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{t('profile.aiSummaryTitle')}</h2>
              <Button
                variant="ghost"
                className="text-sm text-neutral-300 hover:text-white flex items-center gap-1"
                onClick={() => refetchSummary()}
              >
                {t('profile.regenerate')}
              </Button>
            </div>
            {isLoadingSummary ? (
              <div className="h-6 bg-neutral-700/30 rounded w-3/4 animate-pulse" />
            ) : (
              <p className="text-neutral-300 text-lg">{summaryData?.summary}</p>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Mood Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
      >
        <Card className="mt-6 bg-white/5 backdrop-blur-md text-white border border-white/10">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">{t('profile.moodStats')}</h2>
            {isLoadingEmotions ? (
              <p className="text-neutral-400">{t('profile.loading')}</p>
            ) : (
              <div className="space-y-4">
                {emotionsStats?.data?.map((mood) => (
                  <div key={mood.mood}>
                    <div className="flex justify-between mb-1">
                      <span className="capitalize font-medium text-white">{mood.mood}</span>
                      <span className="text-neutral-400">
                        {mood.count} ({mood.percentage}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-neutral-700/40 rounded">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mood.percentage}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Top Anime by Mood */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.6 }}
      >
        <Card className="mt-6 bg-white/5 backdrop-blur-md text-white border border-white/10">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">{t('profile.topAnime')}</h2>
            {isLoadingTopAnime ? (
              <p className="text-neutral-400">{t('profile.loading')}</p>
            ) : (
              <div className="space-y-6">
                {topAnime?.map((entry) => (
                  <div key={entry.mood}>
                    <h3 className="text-lg font-semibold capitalize mb-2">{entry.mood}</h3>
                    <AnimeGrid animeList={entry.anime ?? []}/>
                    <Separator className="my-6 border-neutral-700" />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
