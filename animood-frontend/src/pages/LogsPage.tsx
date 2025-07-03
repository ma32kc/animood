import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import PageHeader from '@/components/PageHeader';
import { useEffect, useRef, useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { AnimeService, EpisodeLogsService, type AnimeResource, type StoreEpisodeLogRequest } from '../api';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import AsyncAnimeSelect from '@/components/AsyncAnimeSelect';

export default function LogsPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const formRef = useRef<HTMLDivElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const [animeId, setAnimeId] = useState<number | undefined>();
  const [selectedAnime, setSelectedAnime] = useState<AnimeResource | undefined>();
  const [isAnimeLoading, setIsAnimeLoading] = useState(false);
  const [episodeNumber, setEpisodeNumber] = useState<number>(1);
  const [mood, setMood] = useState<string>('happy');
  const [text, setText] = useState<string>('');

  const { data: logs, isLoading: isLoadingLogs } = useQuery({
    queryKey: ['episodeLogs'],
    queryFn: () => EpisodeLogsService.getEpisodeLogs(),
  });

  const createLogMutation = useMutation({
    mutationFn: (data: StoreEpisodeLogRequest) => EpisodeLogsService.createEpisodeLog(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['episodeLogs'] });
      toast.success(t('logs.toast_saved'));
      resetForm();
    },
  });

  const analyzeLogMutation = useMutation({
    mutationFn: (id: number) => EpisodeLogsService.analyzeEpisodeLog(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['episodeLogs'] });
      toast.success(t('logs.toast_analyzed'));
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

  useEffect(() => {
    const id = searchParams.get('anime_id');
    if (id) {
      const parsedId = parseInt(id);
      if (!isNaN(parsedId)) {
        setAnimeId(parsedId);
        setIsAnimeLoading(true);
        AnimeService.getAnimeDetails(parsedId)
          .then((anime) => setSelectedAnime(anime))
          .finally(() => setIsAnimeLoading(false));

        formRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
      searchParams.delete('anime_id');
      setSearchParams(searchParams);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!animeId || isNaN(animeId)) {
      return toast.error(t('logs.toast_select_anime'));
    }
    createLogMutation.mutate({
      anime_id: animeId,
      episode_number: episodeNumber,
      mood,
      text,
    });
  };

  const resetForm = () => {
    setAnimeId(undefined);
    setSelectedAnime(undefined);
    setEpisodeNumber(1);
    setMood('happy');
    setText('');
  };

  const groupedLogs = useMemo(() => {
    if (!logs) return {};
    return logs.reduce((acc, log) => {
      const animeId = log.anime.id;
      if (!acc[animeId]) {
        acc[animeId] = { anime: log.anime, logs: [] };
      }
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
        transition={{ duration: 0.6, ease: 'easeOut' }}
        ref={formRef}
      >
        <Card className="mb-8 backdrop-blur-md bg-white/5 border border-white/10 text-white">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-xl font-semibold mb-2">{t('logs.add')}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-neutral-300">{t('logs.anime')}</label>
                <AsyncAnimeSelect
                  value={animeId}
                  selectedAnime={selectedAnime}
                  isLoading={isAnimeLoading}
                  onChange={(id) => {
                    setAnimeId(id);
                    if (id) {
                      setIsAnimeLoading(true);
                      AnimeService.getAnimeDetails(id)
                        .then((anime) => setSelectedAnime(anime))
                        .finally(() => setIsAnimeLoading(false));
                    } else {
                      setSelectedAnime(undefined);
                    }
                  }}
                />
              </div>

              <div>
                <label className="block text-sm mb-1 text-neutral-300">{t('logs.episode')}</label>
                <Input
                  type="number"
                  min={1}
                  value={episodeNumber}
                  onChange={(e) => setEpisodeNumber(parseInt(e.target.value))}
                />
              </div>

              <div>
                <label className="block text-sm mb-1 text-neutral-300">{t('logs.mood')}</label>
                <select
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  className="w-full bg-white/10 border-white/20 text-white rounded-md p-2"
                >
                  {moods.map((m) => (
                    <option key={m.key} value={m.key}>
                      {m.emoji} {t(`logs.moods.${m.key}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm mb-1 text-neutral-300">{t('logs.text')}</label>
                <Textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} />
              </div>

              <Button type="submit" disabled={createLogMutation.isPending}>
                {createLogMutation.isPending ? t('logs.saving') : t('logs.save')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
      >
        <Card className="backdrop-blur-md bg-white/5 border border-white/10 text-white">
          <CardContent className="p-6 space-y-8">
            <h2 className="text-xl font-semibold">{t('logs.your_logs')}</h2>

            {isLoadingLogs ? (
              <p className="text-neutral-400">{t('logs.loading')}</p>
            ) : Object.keys(groupedLogs).length === 0 ? (
              <p className="text-neutral-400">{t('logs.no_logs_found')}</p>
            ) : (
              Object.values(groupedLogs).map((group) => (
                <div
                  key={group.anime.id}
                  className="rounded-xl bg-gradient-to-br from-white/10 to-white/5 shadow-md p-6 space-y-4 transition duration-300 hover:shadow-lg hover:bg-white/10"
                >
                  <div className="flex items-center gap-4">
                    {group.anime.image && (
                      <img
                        src={group.anime.image}
                        alt={group.anime.title}
                        className="w-20 h-32 object-cover rounded-md border border-white/10"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold text-2xl text-white">{group.anime.title}</h3>
                      <p className="text-neutral-400 text-sm">Всего логов: {group.logs.length}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {group.logs.map((log) => {
                      const moodObj = moods.find((m) => m.key === log.mood);
                      return (
                        <div key={log.id} className="rounded-lg bg-white/10 p-3 text-white text-sm">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-semibold">Эпизод {log.episode_number}</span>
                            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                              {moodObj?.emoji} {moodObj ? t(`logs.moods.${moodObj.key}`) : log.mood}
                            </span>
                          </div>
                          {log.text && <p className="text-neutral-300">{log.text}</p>}
                          {log.ai_response && (
                            <p className="text-emerald-400 italic mt-1">🤖 {t('logs.ai_comment')}: {log.ai_response}</p>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            className="mt-2 text-white border-white/20 hover:text-white hover:border-white/40"
                            onClick={() => analyzeLogMutation.mutate(log.id)}
                            disabled={analyzeLogMutation.isPending}
                          >
                            {analyzeLogMutation.isPending ? (
                              <span className="animate-pulse">{t('logs.analyzing')}...</span>
                            ) : (
                              <>🔍 {t('logs.analyze')}</>
                            )}
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
