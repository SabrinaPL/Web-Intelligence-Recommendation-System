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
  const [recommendationType, setRecommendationType] = useState<
    "users" | "movies"
  >("users");
  const [isItemBased, setIsItemBased] = useState<boolean>(false);

  const handleSelectUser = (id: string) => {
    setUserID(id);
    setRecommendations([]); // Clear recommendations when user changes
    setShowTable(false); // Hide table when user changes
    setIsItemBased(false); // Reset item-based state
  };

  const handleSelectSimilarity = async (value: string) => {
    setSimilarity(value);
    setIsItemBased(false);
  };

  const handleEndpointUserBased = async (similarity: string, type: string) => {
    const response = await fetch(
      `http://localhost:3000/recommendations/${type}/${similarity}/${userID}`
    );
    const data = await response.json();
    setRecommendations(data);
    setConfirmedResultsAmount(resultsAmount);
    setShowTable(true);
    setIsItemBased(false);
  };

  const handleGetUsersRecommendations = async () => {
    setRecommendationType("users");
    switch (similarity) {
      case "euclidean":
        handleEndpointUserBased("euclidean", "users");
        break;
      case "pearson":
        handleEndpointUserBased("pearson", "users");
        break;
      default:
        break;
    }
  };

  const handleGetMoviesRecommendations = async () => {
    setRecommendationType("movies");
    switch (similarity) {
      case "euclidean":
        handleEndpointUserBased("euclidean", "movies");
        break;
      case "pearson":
        handleEndpointUserBased("pearson", "movies");
        break;
      default:
        break;
    }
  };

  const handleGetMoviesRecommendationsItemBased = async () => {
    const response = await fetch(
      `http://localhost:3000/recommendations/movies/item-based/${userID}`
    );
    const data = await response.json();
    setRecommendationType("movies");
    setRecommendations(data);
    setConfirmedResultsAmount(resultsAmount);
    setShowTable(true);

    if (similarity === "pearson") {
      setIsItemBased(true);
      return;
    }
   
  };

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setResultsAmount(parseInt(event.target.value));
  };

  return (
    <>
      <H1 text="Recommendation system" className="mb-4" />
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

        <RecommendationsButton
          onGetRecommendations={handleGetMoviesRecommendationsItemBased}
          text={"Find recommendations, item-based"}
        />
      </div>
      {showTable && (
        <RecommendationTable
          recommendations={recommendations}
          resultsAmount={confirmedResultsAmount} // Pass the confirmed results amount to the table from the button action
          type={recommendationType}
          isItemBased={isItemBased}
        />
      )}
    </>
  );
}

export default App;
