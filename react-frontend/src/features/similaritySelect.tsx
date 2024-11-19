import { Small } from "@/components/typography/small";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SimilaritySelectProps {
  onSelectSimilarity: (value: string) => void;
}

export default function SimilaritySelect({
  onSelectSimilarity,
}: SimilaritySelectProps) {
  return (
    <div className="">
      <Small text="Similarity" />
      <Select onValueChange={onSelectSimilarity}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Choose a similarity" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value={"euclidean"}>Euclidean</SelectItem>
            <SelectItem value={"pearson"}>Pearson</SelectItem>

            
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
