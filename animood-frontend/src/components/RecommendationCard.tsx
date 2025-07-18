import { Button } from '@/components/ui/button';
import AnimeCard from '@/components/AnimeCard';
import { Card } from '@/components/ui/card';
import type { AiLogResource } from '../api/models/AiLogResource';
import { useTranslation } from 'react-i18next';

interface RecommendationCardProps {
  recommendation: AiLogResource;
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

export default function RecommendationCard({ recommendation, onDelete, isDeleting }: RecommendationCardProps) {
  const { t } = useTranslation();

  return (
    <div className="rounded-xl bg-white/5 p-4 border border-white/10 text-white">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-semibold">
          {t('recommendations.basedOnMood')}{' '}
          <span className="capitalize">{recommendation.mood}</span>
        </h2>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onDelete(recommendation.id)}
          disabled={isDeleting}
        >
          {isDeleting ? t('recommendations.deleting') : t('recommendations.delete')}
        </Button>
      </div>

      <p className="text-neutral-300 text-sm mb-3">
        {t('recommendations.originalInput')} <em>"{recommendation.input_text}"</em>
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {recommendation.recommendations.map((rec, idx) =>
          'id' in rec && rec.image ? (
            <AnimeCard key={rec.id} anime={rec} />
          ) : (
            <Card key={`text-${idx}`} className="group relative rounded-xl overflow-hidden shadow-md bg-white/10 border border-white/20 flex items-center justify-center p-4">
              <h4 className="text-sm font-semibold text-center">{rec.title}</h4>
            </Card>
          )
        )}
      </div>

      <p className="text-neutral-500 text-xs mt-4">
        {t('recommendations.generatedAt')} {new Date(recommendation.created_at).toLocaleString()}
      </p>
    </div>
  );
}
