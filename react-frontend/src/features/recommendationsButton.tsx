import { Button } from "@/components/ui/button";

interface GetRecommendationsButtonProps {
  onGetRecommendations: () => void;
  text: string;
}

export default function RecommendationsButton({
  onGetRecommendations, text,
}: GetRecommendationsButtonProps) {
  return <Button onClick={onGetRecommendations} className="rounded-xl">{text}</Button>;
}
