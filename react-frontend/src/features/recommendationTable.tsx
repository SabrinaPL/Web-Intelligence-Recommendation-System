import { H2 } from "@/components/typography/h2";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Recommendation {
  name: string;
  id: string;
  score: string;
}

interface RecommendationTableProps {
  recommendations: Recommendation[];
  resultsAmount: number;
  type: "users" | "movies"; // New prop to distinguish type
}

export default function RecommendationTable({
  recommendations,
  resultsAmount,
  type,
}: RecommendationTableProps) {
  const displayedRecommendations = recommendations.slice(0, resultsAmount);

  return (
    <div className="mt-5">
      <H2 text="Recommendations" className="border-b-0" />
      {type === "movies" && (
        <>
          {displayedRecommendations.length === 0 ? (
            <div className="text-sm text-gray-500">
              This user has seen all movies in our dataset. No recommendations
              available.
            </div>
          ) : (
            displayedRecommendations.length < resultsAmount && (
              <div className="text-sm text-gray-500">
                Only {displayedRecommendations.length} recommendations available
                in our dataset.
              </div>
            )
          )}
        </>
      )}
      {displayedRecommendations.length > 0 && (
        <Table className="w-[500px]">
          <TableHeader className="bg-accent">
            <TableRow>
              <TableHead>
                {type === "users" ? "User Name" : "Movie Name"}
              </TableHead>
              <TableHead>{type === "users" ? "User ID" : "Movie ID"}</TableHead>
              <TableHead>Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedRecommendations.map((recommendation: Recommendation) => (
              <TableRow key={recommendation.id}>
                <TableCell>{recommendation.name}</TableCell>
                <TableCell>{recommendation.id}</TableCell>
                <TableCell>{recommendation.score}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
