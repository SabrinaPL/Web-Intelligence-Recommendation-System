import { Small } from "@/components/typography/small";

interface Recommendation {
  movieName: string;
  movieId: string;
  score: string;
}

interface RecommendationTableProps {
  recommendations: Recommendation[];
  resultsAmount: number;
}

export default function RecommendationTable({ recommendations, resultsAmount }: RecommendationTableProps) {
  const displayedRecommendations = recommendations.slice(0, resultsAmount);

  return (
    <div className="mt-5">
      <Small text="Recommendations" />
      <div className="flex flex-col gap-1">
        {displayedRecommendations.length < resultsAmount && (
          <div className="text-sm text-gray-500">
            Only {displayedRecommendations.length} recommendations available in our dataset.
          </div>
        )}
        {displayedRecommendations.map((recommendation: Recommendation) => (
          <div key={recommendation.movieId}>
            {recommendation.movieName} - {recommendation.movieId} - {recommendation.score}
          </div>
        ))}
      </div>
    </div>
  );
}
