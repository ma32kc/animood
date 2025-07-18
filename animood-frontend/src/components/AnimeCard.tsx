import { Link } from 'react-router-dom';
import { type AnimeResource } from '../api';
import { useTranslation } from 'react-i18next';
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from '@/components/ui/hover-card';
import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface AnimeCardProps {
  anime: AnimeResource;
  isSelected?: boolean;
  onDeselect?: () => void;
}

export default function AnimeCard({ anime, onDeselect }: AnimeCardProps) {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);

  const getLocalizedTitle = () => {
    const lang = i18n.language;
    if (lang === 'ru-RU' || lang.startsWith('ru')) return anime.title_ru || anime.title_en || anime.title;
    return anime.title_en || anime.title_ru || anime.title;
  };

  const getYear = () => anime.aired_on ? anime.aired_on.slice(0, 4) : '—';

  const title = getLocalizedTitle();

  const handleClose = () => {
    setOpen(false);
    if (onDeselect) onDeselect();
  };

  return (
    <HoverCard open={open} onOpenChange={setOpen}>
      <HoverCardTrigger asChild>
        <article
          className="group relative flex flex-col rounded-2xl overflow-hidden bg-zinc-800/60 border border-white/10 hover:border-blue-400 hover:shadow-lg transition duration-300 cursor-pointer"
          itemScope
          itemType="http://schema.org/Movie"
        >
          <Link
            to={`/anime/${anime.id}`}
            className="block w-full overflow-hidden"
            itemProp="url"
          >
            <div className="w-full aspect-[3/4]">
              <img
                src={anime.image}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                itemProp="image"
              />
            </div>

            <div className="flex flex-col flex-grow p-3 bg-zinc-800">
              <div className="block text-sm sm:text-base font-semibold leading-tight text-white truncate">
                {title}
              </div>

              <div className="mt-1 flex justify-between items-center text-zinc-300 text-xs sm:text-sm">
                <span className="flex items-center gap-1">
                  <span className="text-yellow-400">★</span>
                  <span>{anime.score ?? '-'}</span>
                </span>
                <span>{getYear()}</span>
              </div>

              <meta itemProp="dateCreated" content={anime.aired_on ?? ''} />
            </div>
          </Link>
        </article>
      </HoverCardTrigger>

      <HoverCardContent
        side="right"
        align="start"
        className="relative w-80 max-w-xs bg-zinc-100 text-black rounded-xl p-4 shadow-xl border border-zinc-300 text-sm space-y-4"
      >
        {/* Крестик в правом верхнем углу */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 block rounded-full"
          aria-label="Close"
        >
          <X size={16} className="text-zinc-100" />
        </button>

        {/* Название */}
        <div className="font-semibold text-lg pr-6 max-w-11/12">{title}</div>

        {/* Описание */}
        <div className="text-zinc-700 whitespace-pre-wrap max-h-40 overflow-y-auto">
          {anime.description
            ? anime.description.length > 200
              ? anime.description.slice(0, 200) + '…'
              : anime.description
            : t('anime.noDescription')}
        </div>

        {/* Бейджи */}
        <div className="flex flex-wrap gap-2 border-t border-zinc-300 pt-2">
          {anime.status && <Badge variant="secondary">{anime.status}</Badge>}
          {anime.episodes && <Badge variant="secondary">{anime.episodes} {t('anime.episodes')}</Badge>}
          {anime.rating && <Badge variant="secondary">{anime.rating}</Badge>}
        </div>

        {/* Кнопка просмотра */}
        <div className="pt-2">
          <Button asChild className="w-full">
            <Link to={`/anime/${anime.id}`}>
              {t('anime.watch') ?? 'Смотреть'}
            </Link>
          </Button>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
