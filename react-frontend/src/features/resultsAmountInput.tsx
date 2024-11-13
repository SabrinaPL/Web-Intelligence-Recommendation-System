import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ResultsAmountInputProps {
  onAmountChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ResultsAmountInput({ onAmountChange }: ResultsAmountInputProps) {
  return (
    <div>
      <Label htmlFor="results-amount">Results amount</Label>
      <Input id="results-amount" type="number" onChange={onAmountChange} />
    </div>
  );
}
