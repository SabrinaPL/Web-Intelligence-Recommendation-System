import fs from "fs-extra";
import { datasetPath } from "../../config.js";


export class RatingsController {
  getAllRatings = async () => {
    const ratings = [];
    const filePath = datasetPath + "/ratings.csv";

    try {
      const data = await fs.readFile(filePath, "utf8");
      const lines = data.split("\n");


      for (let i = 1; i < lines.length - 1; i++) {
        const [userId, movieId, rating] = lines[i].split(";");
        ratings.push({ userId, movieId, rating: parseFloat(rating) });
      }
      return ratings;
    } catch (error) {
      console.error("Error loading ratings:", error);
      throw error;
    }
  };
}
