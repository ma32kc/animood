import { Link } from 'react-router-dom';
import { type AnimeResource } from '../api';
import { useTranslation } from 'react-i18next';
import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
} from "@/components/ui/hover-card";
import { Badge } from "@/components/ui/badge";

interface AnimeCardProps {
    anime: AnimeResource;
}

export default function AnimeCard({ anime }: AnimeCardProps) {
    const { i18n } = useTranslation();

    const getLocalizedTitle = () => {
        const lang = i18n.language;
        if (lang === 'ru-RU') return anime.title_ru || anime.title_en || anime.title;
        return anime.title_en || anime.title_ru || anime.title;
    };

    const getYear = () => anime.aired_on ? anime.aired_on.slice(0, 4) : '—';

    const title = getLocalizedTitle();

    return (
        <HoverCard>
            <HoverCardTrigger asChild>
                <article
                    className="group relative flex flex-col rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:shadow-lg transition duration-300 cursor-pointer"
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

                        <div className="flex flex-col flex-grow p-3 bg-zinc-50 dark:bg-zinc-900">
                            <div className="block text-sm sm:text-base font-medium leading-tight text-zinc-800 dark:text-zinc-100 truncate transition-colors duration-200">
                                {title}
                            </div>

                            <div className="mt-1 flex justify-between items-center text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm">
                                <span className="flex items-center gap-1">
                                    <span className="text-yellow-500">★</span>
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
                className="w-80 max-w-xs bg-zinc-900/95 text-white rounded-xl p-4 shadow-xl backdrop-blur-md border border-zinc-700 text-sm space-y-4"
            >
                <div className="font-semibold text-lg">{title}</div>

                <div className="text-zinc-300 whitespace-pre-wrap">
                    {anime.description
                        ? anime.description.length > 200
                            ? anime.description.slice(0, 200) + '…'
                            : anime.description
                        : 'Описание отсутствует.'}
                </div>

                <div className="flex flex-col gap-2 text-xs text-zinc-400 pt-2 border-t border-zinc-700">
                    <div className="flex justify-between">
                        <span className="flex items-center gap-1">
                            <span className="text-yellow-500">★</span>
                            <span className="font-medium">{anime.score ?? '-'}</span>
                        </span>
                        <span className="font-medium">{getYear()}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {anime.status && <Badge variant="secondary">{anime.status}</Badge>}
                        {anime.episodes && <Badge variant="secondary">{anime.episodes} эпизодов</Badge>}
                        {anime.rating && <Badge variant="secondary">{anime.rating}</Badge>}
                    </div>
                </div>
            </HoverCardContent>

        </HoverCard>
    );
}
