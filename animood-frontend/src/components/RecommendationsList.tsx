import RecommendationCard from './RecommendationCard';
import type { AiLogResource } from '../api/models/AiLogResource';

interface RecommendationsListProps {
  recommendations: AiLogResource[];
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

export default function RecommendationsList({ recommendations, onDelete, isDeleting }: RecommendationsListProps) {
  return (
    <div className="space-y-8">
      {recommendations.map((item) => (
        <RecommendationCard
          key={item.id}
          recommendation={item}
          onDelete={onDelete}
          isDeleting={isDeleting}
        />
      ))}
    </div>
  );
}
