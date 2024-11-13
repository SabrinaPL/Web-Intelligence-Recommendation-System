import { useState } from "react";
import RecommendationsButton from "./features/recommendationsButton";
import RecommendationTable from "./features/recommendationTable";
import SimilaritySelect from "./features/similaritySelect";
import UserSelect from "./features/userSelect";
import { H1 } from "@/components/typography/h1";

interface Recommendation {
  movieName: string;
  movieId: string;
  score: string;
}

function App() {
  const [userID, setUserID] = useState<string>("");
  const [similarity, setSimilarity] = useState<string>("");
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  const handleSelectUser = (id: string) => {
    setUserID(id);
    setRecommendations([]); // Clear recommendations when user changes
  };

  const handleSelectSimilarity = async (value: string) => {
    setSimilarity(value);
  };

  const handleGetRecommendations = async () => {
    if (similarity === "euclidean") {
      const response = await fetch(
        `http://localhost:3000/recommendations/${userID}`
      );
      const data = await response.json();
      setRecommendations(data);
    } else if (similarity === "pearson") {
      console.log("Pearson similarity not implemented");
    }
  };

  return (
    <>
      <H1 text="Get movie recomendations for users" />
      <div className="flex items-center gap-5">
        <UserSelect onSelectUser={handleSelectUser} />
        <SimilaritySelect onSelectSimilarity={handleSelectSimilarity} />
        <div className="mt-auto">
          <RecommendationsButton
            onGetRecommendations={handleGetRecommendations}
          />
        </div>
      </div>
      <RecommendationTable recommendations={recommendations} />
    </>
  );
}

export default App;
