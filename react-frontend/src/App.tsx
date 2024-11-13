import { useState } from "react";
import RecommendationsButton from "./features/recommendationsButton";
import RecommendationTable from "./features/recommendationTable";
import SimilaritySelect from "./features/similaritySelect";
import UserSelect from "./features/userSelect";
import { H1 } from "@/components/typography/h1";
import ResultsAmountInput from "./features/resultsAmountInput";

interface Recommendation {
  name: string;
  id: string;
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
  const [recommendationType, setRecommendationType] = useState<"users" | "movies">("users");

  const handleSelectUser = (id: string) => {
    setUserID(id);
    setRecommendations([]); // Clear recommendations when user changes
    setShowTable(false); // Hide table when user changes
  };

  const handleSelectSimilarity = async (value: string) => {
    setSimilarity(value);
  };

  const handleGetUsersRecommendations = async () => {
    setRecommendationType("users");
    if (similarity === "euclidean") {
      const response = await fetch(
        `http://localhost:3000/recommendations/users/euclidean/${userID}`
      );
      const data = await response.json();
      setRecommendations(data);
      setShowTable(true);
    } else if (similarity === "pearson") {
      const response = await fetch(
        `http://localhost:3000/recommendations/users/pearson/${userID}`
      );
      const data = await response.json();
      setRecommendations(data);
      setConfirmedResultsAmount(resultsAmount);
      setShowTable(true);
    }
  };

  const handleGetMoviesRecommendations = async () => {
    setRecommendationType("movies");
    if (similarity === "euclidean") {
      const response = await fetch(
        `http://localhost:3000/recommendations/movies/euclidean/${userID}`
      );
      const data = await response.json();

      setRecommendations(data);
      setConfirmedResultsAmount(resultsAmount);
      setShowTable(true);
    } else if (similarity === "pearson") {
      const response = await fetch(
        `http://localhost:3000/recommendations/movies/pearson/${userID}`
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
      </div>
        <div className="flex mt-4 gap-4">
          <RecommendationsButton
            onGetRecommendations={handleGetUsersRecommendations}
            text={"Find top matching users"}
          />
          <RecommendationsButton
            onGetRecommendations={handleGetMoviesRecommendations}
            text={"Find recommended movies"}
          />

        </div>
      {showTable && (
        <RecommendationTable
          recommendations={recommendations}
          resultsAmount={confirmedResultsAmount} // Pass the confirmed results amount to the table from the button action
          type={recommendationType}
        />
      )}
    </>
  );
}

export default App;
