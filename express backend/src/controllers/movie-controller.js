import fs from "fs-extra";
import { datasetPath } from "../../config.js";

export class MovieController {
  // Gets all movies by reading the data from the movies.csv file. Sends the users as a JSON response with id, name and year.
  getAllMovies = async () => {
    const movies = [];
    const filePath = datasetPath + "/movies.csv"; 

    try {
      const data = await fs.readFile(filePath, "utf8");
      const lines = data.split("\n");

      // Skip the first line (header). Skip the last line (empty).
      for (let i = 1; i < lines.length - 1; i++) {
        const [id, nameUnprocessed, year] = lines[i].split(";");
        const name = nameUnprocessed.replace(/"/g, "");
        movies.push({ id, name, year });
      }

      return movies;
    } catch (error) {
      console.log(error);
    }
  };

  getMovieName = async (movieId) => {
    const movies = await this.getAllMovies();
    const movie = movies.find((movie) => movie.id === movieId);
    return movie.name;
  }
}
