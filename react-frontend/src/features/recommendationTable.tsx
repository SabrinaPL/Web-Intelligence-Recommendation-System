import { H4 } from "@/components/typography/h4";
import { Small } from "@/components/typography/small";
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
  type: "users" | "movies";
  isItemBased: boolean;
}

export default function RecommendationTable({
  recommendations,
  resultsAmount,
  type,
  isItemBased,
}: RecommendationTableProps) {
  const displayedRecommendations = recommendations.slice(0, resultsAmount);

  return (
    <div className="mt-5">
      <H4 text="Recommendations" className="border-b-0" />
      {type === "movies" && (
        <>
          {displayedRecommendations.length === 0 ? (
            <Small
              className=" text-gray-500"
              text="This user has seen all movies in our dataset. No recommendations
              available."
            />
          ) : (
            displayedRecommendations.length < resultsAmount && (
              <Small
                className=" text-gray-500"
                text={`Only ${displayedRecommendations.length} movie available in our dataset that the user has not seen.`}
              />
            )
          )}
        </>
      )}

      {isItemBased && (
        <div>
          <Small text="Item-based not implemented for Pearson, only using Euclidean measure." className="text-red-500" />
        </div>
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
