import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

interface GroupedLogsProps {
  groupedLogs: Record<number, { anime: any; logs: any[] }>;
  moods: { key: string; emoji: string }[];
  onAnalyze: (id: number) => void;
  onGenerateRecommendations: (id: number) => void;
  isAnalyzing: boolean;
  isGenerating: boolean;
}

export default function GroupedLogs({
  groupedLogs,
  moods,
  onAnalyze,
  onGenerateRecommendations,
  isAnalyzing,
  isGenerating,
}: GroupedLogsProps) {
  const { t } = useTranslation();

  return (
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
                <div className="flex gap-2 mt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-white border-white/20 hover:text-white hover:border-white/40"
                    onClick={() => onAnalyze(log.id)}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <span className="animate-pulse">{t('logs.analyzing')}...</span>
                    ) : (
                      <>🔍 {t('logs.analyze')}</>
                    )}
                  </Button>

                  <Button
                    variant="secondary"
                    size="sm"
                    className="text-white border-white/20 hover:text-white hover:border-white/40"
                    onClick={() => onGenerateRecommendations(log.id)}
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <span className="animate-pulse">{t('logs.generating')}...</span>
                    ) : (
                      <>✨ {t('logs.generate_recommendations')}</>
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    ))
  );
}
