import { AnimeService, type AnimeResource } from '../api';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import AsyncAnimeSelect from '@/components/AsyncAnimeSelect';
import { useTranslation } from 'react-i18next';

interface LogFormProps {
  onSubmit: (data: { animeId: number; episodeNumber: number; mood: string; text: string }) => void;
  isSubmitting: boolean;
  defaultAnimeId?: number;
}

export default function LogForm({ onSubmit, isSubmitting, defaultAnimeId }: LogFormProps) {
  const { t } = useTranslation();

  const [animeId, setAnimeId] = useState<number | undefined>(defaultAnimeId);
  const [selectedAnime, setSelectedAnime] = useState<AnimeResource | undefined>();
  const [isAnimeLoading, setIsAnimeLoading] = useState(false);
  const [episodeNumber, setEpisodeNumber] = useState<number>(1);
  const [mood, setMood] = useState<string>('happy');
  const [text, setText] = useState<string>('');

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
    if (defaultAnimeId) {
      setIsAnimeLoading(true);
      AnimeService.getAnimeDetails(defaultAnimeId)
        .then((anime) => setSelectedAnime(anime))
        .finally(() => setIsAnimeLoading(false));
    }
  }, [defaultAnimeId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!animeId || isNaN(animeId)) return;
    onSubmit({ animeId, episodeNumber, mood, text });
    setAnimeId(undefined);
    setSelectedAnime(undefined);
    setEpisodeNumber(1);
    setMood('happy');
    setText('');
  };

  return (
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

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t('logs.saving') : t('logs.save')}
      </Button>
    </form>
  );
}
