import { H2 } from "@/components/typography/h2";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"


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
      <H2 text="Recommendations" className="border-b-0" />
      {displayedRecommendations.length < resultsAmount && (
          <div className="text-sm text-gray-500">
            Only {displayedRecommendations.length} recommendations available in our dataset.
          </div>
        )}
        <Table className="w-[500px]">
          <TableHeader className="bg-accent">
            <TableRow>
              <TableHead>Movie name</TableHead>
              <TableHead>Movie ID</TableHead>
              <TableHead>Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedRecommendations.map((recommendation: Recommendation) => (
              <TableRow key={recommendation.movieId}>
                <TableCell>{recommendation.movieName}</TableCell>
                <TableCell>{recommendation.movieId}</TableCell>
                <TableCell>{recommendation.score}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
    </div>
  );
}
