import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { EpisodeLogsService, AuthenticationService, ProfileService } from '@/api';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function DashboardPage() {
    const { t } = useTranslation();
    const queryClient = useQueryClient();

    const { data: user } = useQuery({
        queryKey: ['currentUser'],
        queryFn: () => AuthenticationService.getCurrentUser(),
    });

    const { data: logs, isLoading: loadingLogs } = useQuery({
        queryKey: ['episodeLogs'],
        queryFn: () => EpisodeLogsService.getEpisodeLogs(),
        enabled: !!user,
    });

    const { data: emotionsSummary, isLoading: loadingSummary } = useQuery({
        queryKey: ['emotionsSummary'],
        queryFn: () => ProfileService.getEmotionsStats(),
        enabled: !!user,
    });

    const { data: moodRecs, isLoading: loadingMoodRecs } = useQuery({
        queryKey: ['recommendedAnime'],
        queryFn: () => ProfileService.getTopAnimeByMood(),
        enabled: !!user,
    });

    const analyzeLogMutation = useMutation({
        mutationFn: (id: number) => EpisodeLogsService.analyzeEpisodeLog(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['episodeLogs'] });
            toast.success(t('dashboard.toast_analyzed'));
        },
    });

    return (
        <div className="">
            <motion.h1
                className="text-3xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            >
                👋 {t('dashboard.welcome', { name: user?.name || t('dashboard.user') })}
            </motion.h1>

            {/* Быстрые действия */}
            <motion.div
                className="flex flex-wrap gap-3 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
            >
                <Link to="/logs">
                    <Button size="sm" className="text-white">➕ {t('dashboard.add_log')}</Button>
                </Link>
                <Link to="/anime">
                    <Button size="sm" variant="secondary" className="text-white hover:text-neutral-200">{t('dashboard.library')}</Button>
                </Link>
                <Link to="/analytics">
                    <Button size="sm" variant="outline" className="text-white hover:text-neutral-200">{t('dashboard.analytics')}</Button>
                </Link>
            </motion.div>

            {/* Топ эмоции */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
            >
                <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/10 backdrop-blur-md border border-white/10 rounded-xl mb-6">
                    <CardContent className="p-6">
                        <h2 className="text-xl font-bold text-white mb-4">{t('dashboard.top_emotions')}</h2>
                        {loadingSummary ? (
                            <p className="text-neutral-400">{t('common.loading')}</p>
                        ) : emotionsSummary?.data?.length ? (
                            <div className="flex flex-wrap gap-3">
                                {emotionsSummary.data.slice(0, 5).map((emotion) => (
                                    <div
                                        key={emotion.mood}
                                        className="bg-white/10 rounded-lg px-4 py-2 flex items-center justify-between min-w-[120px]"
                                    >
                                        <span className="capitalize text-white">
                                            {t(`logs.moods.${emotion.mood}`, emotion.mood)}
                                        </span>
                                        <span className="mx-2 text-neutral-500">•</span>
                                        <span className="text-neutral-300">{emotion.percentage}%</span>

                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-neutral-400">{t('dashboard.no_emotions')}</p>
                        )}
                    </CardContent>
                </Card>
            </motion.div>

            {/* Рекомендованное аниме */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
            >
                <Card className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/10 rounded-xl mb-6">
                    <CardContent className="p-6">
                        <h2 className="text-xl font-bold text-white mb-4">{t('dashboard.recommended_anime')}</h2>
                        {loadingMoodRecs ? (
                            <p className="text-neutral-400">{t('common.loading')}</p>
                        ) : moodRecs?.length ? (
                            moodRecs.slice(0, 1).map((entry) => (
                                <div key={entry.mood}>
                                    <h3 className="text-lg font-semibold capitalize mb-2">{t(`logs.moods.${entry.mood}`)}</h3>
                                    <div className="flex gap-4 overflow-x-auto">
                                        {entry.anime.slice(0, 3).map((anime) => (
                                            <Link to={`/anime/${anime.id}`} key={anime.id}>
                                                <div className="relative w-28 h-40 rounded-lg overflow-hidden bg-white/10 border border-white/10 hover:scale-105 transition">
                                                    <img
                                                        src={anime.image}
                                                        alt={anime.title}
                                                        className="absolute inset-0 w-full h-full object-cover"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                                                    <div className="absolute bottom-0 p-1 text-xs text-white truncate">{anime.title}</div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-neutral-400">{t('dashboard.no_recommendations')}</p>
                        )}
                    </CardContent>
                </Card>
            </motion.div>

            {/* Последние логи */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.4 }}
            >
                <Card className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/10 rounded-xl">
                    <CardContent className="p-6 space-y-6">
                        <h2 className="text-xl font-bold text-white">{t('dashboard.recent_logs')}</h2>
                        {loadingLogs ? (
                            <p className="text-neutral-400">{t('common.loading')}</p>
                        ) : logs?.length ? (
                            <div className="space-y-4">
                                {logs.slice(0, 5).map((log) => (
                                    <div
                                        key={log.id}
                                        className="rounded-lg bg-white/10 p-4 text-white text-sm transition hover:bg-white/20"
                                    >
                                        <div className="flex justify-between items-center mb-1">
                                            <Link to={`/anime/${log.anime.id}`}>
                                                <h3 className="font-semibold hover:underline">{log.anime.title}</h3>
                                            </Link>
                                            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs capitalize">
                                                {t(`logs.moods.${log.mood}`)}
                                            </span>
                                        </div>
                                        <p className="text-neutral-300">
                                            {t('dashboard.episode')}: {log.episode_number} — {new Date(log.created_at).toLocaleDateString()}
                                        </p>
                                        {log.text && (
                                            <p className="text-neutral-400 mt-1 truncate">{log.text}</p>
                                        )}
                                        {log.ai_response && (
                                            <p className="text-emerald-400 italic mt-1">🤖 {t('dashboard.ai_response')}: {log.ai_response}</p>
                                        )}
                                        <div className="mt-2 flex gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="text-white border-white/20 hover:text-neutral-200 hover:border-white/40"
                                                onClick={() => analyzeLogMutation.mutate(log.id)}
                                                disabled={analyzeLogMutation.isPending}
                                            >
                                                {analyzeLogMutation.isPending ? (
                                                    <span className="animate-pulse">{t('dashboard.analyzing')}...</span>
                                                ) : (
                                                    <>🔍 {t('dashboard.analyze')}</>
                                                )}
                                            </Button>
                                            <Link to={`/anime/${log.anime.id}`}>
                                                <Button size="sm" variant="secondary" className="text-white hover:text-neutral-200">{t('dashboard.details')}</Button>
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-neutral-400">{t('dashboard.no_logs')}</p>
                        )}
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
