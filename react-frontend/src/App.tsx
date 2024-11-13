import { useState } from "react";
import RecommendationsButton from "./features/recommendationsButton";
import RecommendationTable from "./features/recommendationTable";
import SimilaritySelect from "./features/similaritySelect";
import UserSelect from "./features/userSelect";
import { H1 } from "@/components/typography/h1";
import ResultsAmountInput from "./features/resultsAmountInput";

interface Recommendation {
  movieName: string;
  movieId: string;
  score: string;
}

function App() {
  const [userID, setUserID] = useState<string>("");
  const [similarity, setSimilarity] = useState<string>("");
  const [resultsAmount, setResultsAmount] = useState<number>(0);
  const [confirmedResultsAmount, setConfirmedResultsAmount] =
    useState<number>(0);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [showTable, setShowTable] = useState<boolean>(false);

  const handleSelectUser = (id: string) => {
    setUserID(id);
    setRecommendations([]); // Clear recommendations when user changes
    setShowTable(false); // Hide table when user changes
  };

  const handleSelectSimilarity = async (value: string) => {
    setSimilarity(value);
  };

  const handleGetRecommendations = async () => {
    if (similarity === "euclidean") {
      const response = await fetch(
        `http://localhost:3000/recommendations/euclidean/${userID}`
      );
      const data = await response.json();
      setRecommendations(data);
      setConfirmedResultsAmount(resultsAmount);
      setShowTable(true);
    } else if (similarity === "pearson") {
      const response = await fetch(
        `http://localhost:3000/recommendations/pearson/${userID}`
      );
      const data = await response.json();
      setRecommendations(data);
      setConfirmedResultsAmount(resultsAmount);
      setShowTable(true);
    }
  };

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setResultsAmount(parseInt(event.target.value));
  };

  return (
    <>
      <H1 text="Movie recomendations for users" className="mb-4" />
      <div className="flex items-center gap-4">
        <UserSelect onSelectUser={handleSelectUser} />
        <SimilaritySelect onSelectSimilarity={handleSelectSimilarity} />
        <ResultsAmountInput onAmountChange={handleAmountChange} />
        <div className="mt-auto">
          <RecommendationsButton
            onGetRecommendations={handleGetRecommendations}
          />
        </div>
      </div>
      {showTable && (
        <RecommendationTable
          recommendations={recommendations}
          resultsAmount={confirmedResultsAmount} // Pass the confirmed results amount to the table from the button action
        />
      )}
    </>
  );
}

export default App;
