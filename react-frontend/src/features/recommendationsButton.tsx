import { Button } from "@/components/ui/button";

interface GetRecommendationsButtonProps {
  onGetRecommendations: () => void;
}

export default function RecommendationsButton({
  onGetRecommendations,
}: GetRecommendationsButtonProps) {
  return <Button onClick={onGetRecommendations}>Get recommendations</Button>;
}
