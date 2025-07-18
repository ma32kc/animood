import AnimeCard from '@/components/AnimeCard';
import { type AnimeResource } from '../api';

interface AnimeGridProps {
  animeList: AnimeResource[];
}

export default function AnimeGrid({ animeList }: AnimeGridProps) {
  return (
    <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {animeList.map((anime) => (
        <AnimeCard anime={anime} key={anime.id}/>
      ))}
    </div>
  );
}
