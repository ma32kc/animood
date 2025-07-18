import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import PageHeader from '@/components/PageHeader';
import { useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  EpisodeLogsService,
  RecommendationsService,
  type StoreEpisodeLogRequest,
} from '../api';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import LogForm from '@/components/LogForm';
import GroupedLogs from '@/components/GroupedLogs';
import { useSearchParams } from 'react-router-dom';

export default function LogsPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  const defaultAnimeId = searchParams.get('anime_id');

  const { data: logs, isLoading: isLoadingLogs } = useQuery({
    queryKey: ['episodeLogs'],
    queryFn: () => EpisodeLogsService.getEpisodeLogs(),
  });

  const createLogMutation = useMutation({
    mutationFn: (data: StoreEpisodeLogRequest) =>
      EpisodeLogsService.createEpisodeLog(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['episodeLogs'] });
      toast.success(t('logs.toast_saved'));
    },
  });

  const analyzeLogMutation = useMutation({
    mutationFn: (id: number) => EpisodeLogsService.analyzeEpisodeLog(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['episodeLogs'] });
      toast.success(t('logs.toast_analyzed'));
    },
  });

  const generateRecommendationsMutation = useMutation({
    mutationFn: (id: number) =>
      RecommendationsService.generateRecommendations(id),
    onSuccess: (data) => {
      toast.success(t('logs.toast_recommendations_generated'));
      console.log('Generated recommendations:', data.recommendations);
      queryClient.invalidateQueries({ queryKey: ['episodeLogs'] });
    },
    onError: () => {
      toast.error(t('logs.toast_recommendations_failed'));
    },
  });

  const moods = [
    { key: 'happy', emoji: '😄' },
    { key: 'sad', emoji: '😢' },
    { key: 'excited', emoji: '🤩' },
    { key: 'relaxed', emoji: '😌' },
    { key: 'angry', emoji: '😠' },
    { key: 'nostalgic', emoji: '📼' },
    { key: 'inspired', emoji: '✨' },
  ];

  const groupedLogs = useMemo(() => {
    if (!logs) return {};
    return logs.reduce((acc, log) => {
      const animeId = log.anime.id;
      if (!acc[animeId]) acc[animeId] = { anime: log.anime, logs: [] };
      acc[animeId].logs.push(log);
      return acc;
    }, {} as Record<number, { anime: any; logs: typeof logs }>);
  }, [logs]);

  return (
    <div>
      <PageHeader title={t('logs.title')} description={t('logs.description')} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="mb-8 backdrop-blur-md bg-white/5 border border-white/10 text-white">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-xl font-semibold mb-2">{t('logs.add')}</h2>
            <LogForm
              defaultAnimeId={
                defaultAnimeId ? Number(defaultAnimeId) : undefined
              }
              onSubmit={({ animeId, episodeNumber, mood, text }) =>
                createLogMutation.mutate({
                  anime_id: animeId,
                  episode_number: episodeNumber,
                  mood,
                  text,
                })
              }
              isSubmitting={createLogMutation.isPending}
            />
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Card className="backdrop-blur-md bg-white/5 border border-white/10 text-white">
          <CardContent className="p-6 space-y-8">
            <h2 className="text-xl font-semibold">{t('logs.your_logs')}</h2>

            {isLoadingLogs ? (
              <p className="text-neutral-400">{t('logs.loading')}</p>
            ) : Object.keys(groupedLogs).length === 0 ? (
              <p className="text-neutral-400">{t('logs.no_logs_found')}</p>
            ) : (
              <GroupedLogs
                groupedLogs={groupedLogs}
                moods={moods}
                onAnalyze={(id) => analyzeLogMutation.mutate(id)}
                onGenerateRecommendations={(id) =>
                  generateRecommendationsMutation.mutate(id)
                }
                isAnalyzing={analyzeLogMutation.isPending}
                isGenerating={generateRecommendationsMutation.isPending}
              />
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
