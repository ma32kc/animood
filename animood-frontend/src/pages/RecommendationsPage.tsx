import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import PageHeader from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RecommendationsService } from '../api';

export default function RecommendationsPage() {
  const queryClient = useQueryClient();

  const { data: recommendations, isLoading } = useQuery({
    queryKey: ['recommendations'],
    queryFn: () => RecommendationsService.getRecommendationsHistory(),
  });

  const generateRecommendation = useMutation({
    mutationFn: () => RecommendationsService.generateRecommendations(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recommendations'] });
    },
  });

  return (
    <div>
      <PageHeader
        title="Recommendations"
        description="Personalized anime recommendations based on your emotions"
      />

      <div className="mb-6">
        <Button
          onClick={() => generateRecommendation.mutate()}
          disabled={generateRecommendation.isPending}
        >
          {generateRecommendation.isPending ? 'Generating...' : 'Generate Recommendation'}
        </Button>
      </div>

      {isLoading ? (
        <p>Loading recommendations...</p>
      ) : (
        <div className="space-y-6">
          {recommendations?.map((item) => (
            <div key={item.id}>
              <h2 className="text-lg font-semibold mb-2">
                Based on your mood: <span className="capitalize">{item.mood}</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {item.anime.map((anime) => (
                  <Card
                    key={anime.id}
                    className="group relative rounded-xl overflow-hidden shadow-md bg-white border"
                  >
                    <img
                      src={anime.image}
                      alt={anime.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <CardContent className="p-2">
                      <h4 className="text-sm font-semibold truncate">{anime.title}</h4>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
