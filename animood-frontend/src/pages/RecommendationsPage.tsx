import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import PageHeader from '@/components/PageHeader';
import RecommendationsList from '@/components/RecommendationsList';
import { RecommendationsService } from '../api';
import type { AiLogResource } from '../api/models/AiLogResource';

export default function RecommendationsPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const { data: recommendations, isLoading } = useQuery<AiLogResource[]>({
    queryKey: ['recommendations'],
    queryFn: () => RecommendationsService.getRecommendationsHistory(),
  });

  const deleteRecommendation = useMutation({
    mutationFn: (id: number) => RecommendationsService.deleteAiLog(id),
    onSuccess: () => {
      toast.success(t('recommendations.deleteSuccess'));
      queryClient.invalidateQueries({ queryKey: ['recommendations'] });
    },
    onError: () => {
      toast.error(t('recommendations.deleteError'));
    },
  });

  return (
    <div>
      <PageHeader
        title={t('recommendations.pageTitle')}
        description={t('recommendations.pageDescription')}
      />

      {isLoading ? (
        <p className="text-neutral-400">{t('recommendations.loading')}</p>
      ) : recommendations?.length === 0 ? (
        <p className="text-neutral-400">{t('recommendations.empty')}</p>
      ) : (
        <RecommendationsList
          recommendations={recommendations!}
          onDelete={(id) => deleteRecommendation.mutate(id)}
          isDeleting={deleteRecommendation.isPending}
        />
      )}
    </div>
  );
}
