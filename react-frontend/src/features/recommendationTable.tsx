import { Small } from "@/components/typography/small";

interface Recommendation {
  movieName: string;
  movieId: string;
  score: string;
}

interface RecommendationTableProps {
  recommendations: Recommendation[];
}

export default function RecommendationTable({recommendations} : RecommendationTableProps) {
  return (
    <div className="mt-5">
      <Small text="Recommendations" />
      <div className="flex flex-col gap-1">
        {recommendations.map((recommendation: Recommendation) => (
          <div key={recommendation.movieId}>
            {recommendation.movieName} - {recommendation.movieId} - {recommendation.score}
          </div>
        ))}
      </div>
    </div>
  );
}