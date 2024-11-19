import { RatingsController } from "./ratings-controller.js";
import { MovieController } from "./movie-controller.js";
import { UserController } from "./user-controller.js";

export class RecommendationController {
  constructor() {
    this.ratingsController = new RatingsController();
    this.moviesController = new MovieController();
    this.usersController = new UserController();
  }

  getUsersRecommendationsWithEuclidean = async (req, res, next) => {
    await this.getUsersRecommendations(
      req,
      res,
      next,
      this.calculateEuclideanDistance
    );
  };

  getUsersRecommendationsWithPearson = async (req, res, next) => {
    await this.getUsersRecommendations(
      req,
      res,
      next,
      this.calculatePearsonCorrelation
    );
  };

  getMovieRecommendationsWithEuclidean = async (req, res, next) => {
    await this.getMovieRecommendations(
      req,
      res,
      next,
      this.calculateEuclideanDistance
    );
  };

  getMovieRecommendationsWithPearson = async (req, res, next) => {
    await this.getMovieRecommendations(
      req,
      res,
      next,
      this.calculatePearsonCorrelation
    );
  };

  getUsersRecommendations = async (req, res, next, similarityMethod) => {
    try {
      const { userId } = req.params;
      const similarities = await this.getUserSimilaritiesToOtherUsers(
        userId,
        similarityMethod
      );

      const recommendations = [];

      for (const otherUserId of Object.keys(similarities)) {
        recommendations.push({
          id: otherUserId,
          name: await this.usersController.getUsernameById(otherUserId),
          score: similarities[otherUserId].toFixed(4),
        });
      }
      recommendations.sort((a, b) => b.score - a.score);
      res.status(200).json(recommendations);
    } catch (error) {
      next(error);
    }
  };

  getMovieRecommendations = async (req, res, next, similarityMethod) => {
    try {
      const { userId } = req.params;

      const similarities = await this.getUserSimilaritiesToOtherUsers(
        userId,
        similarityMethod
      );

      const positiveSimilarities = Object.fromEntries(
        Object.entries(similarities).filter(([_, score]) => score > 0)
      );

      const ratings = await this.ratingsController.getAllRatings();
      const targetUserRatedMovies = new Set(
        ratings.filter((r) => r.userId === userId).map((r) => r.movieId)
      );

      const movies = await this.moviesController.getAllMovies();
      const uniqueMovieIds = movies.map((movie) => movie.id);
      const moviesNotSeenByTargetUser = uniqueMovieIds.filter(
        (movieId) => !targetUserRatedMovies.has(movieId)
      );

      const recommendations = [];

      for (const movieId of moviesNotSeenByTargetUser) {
        let weightedSum = 0;
        let similaritySum = 0;

        for (const otherUserId of Object.keys(positiveSimilarities)) {
          const otherUserRatings = ratings.filter(
            (rating) => rating.userId === otherUserId
          );

          const otherUserRatingForMovie = otherUserRatings.find(
            (rating) => rating.movieId === movieId
          );

          if (otherUserRatingForMovie) {
            weightedSum +=
              otherUserRatingForMovie.rating * similarities[otherUserId];

            similaritySum += similarities[otherUserId];
          }
        }

        const movieName = await this.moviesController.getMovieName(movieId);

        const recommendation = {
          name: movieName,
          id: movieId,
          score: parseFloat((weightedSum / similaritySum).toFixed(4)),
        };
        recommendations.push(recommendation);
      }

      recommendations.sort((a, b) => b.score - a.score);
      res.status(200).json(recommendations);
    } catch (error) {
      next(error);
    }
  };

  getUserSimilaritiesToOtherUsers = async (userId, cb) => {
    try {
      const ratings = await this.ratingsController.getAllRatings();

      const targetUserRatings = ratings.filter(
        (rating) => rating.userId === userId
      );

      const otherUsersRatings = ratings.filter(
        (rating) => rating.userId !== userId
      );

      const similarities = {};
      const uniqueOtherUsers = [
        ...new Set(otherUsersRatings.map((r) => r.userId)),
      ];

      uniqueOtherUsers.forEach((otherUserId) => {
        const otherUserRatings = otherUsersRatings.filter(
          (rating) => rating.userId === otherUserId
        );
        const distance = cb(targetUserRatings, otherUserRatings);

        similarities[otherUserId] = distance;
      });
      return similarities;
    } catch (error) {
      console.error(error);
    }
  };

  calculateEuclideanDistance = (user1, user2) => {
    let similarity = 0;
    let commonRatings = 0;

    const user2RatingsMap = {}; // hash map to store the ratings of user2
    user2.forEach((rating2) => {
      // key: movieId, value: rating
      user2RatingsMap[rating2.movieId] = rating2.rating;
    });

    user1.forEach((ratingUser1) => {
      if (user2RatingsMap[ratingUser1.movieId]) {
        // if key in user2RatingsMap corresponds to a movieId in user1's ratings we have a common rated movie
        similarity += Math.pow(
          ratingUser1.rating - user2RatingsMap[ratingUser1.movieId],
          2
        );
        commonRatings++;
      }
    });

    if (commonRatings === 0) {
      return 0;
    }
    const invertedScore = 1 / (1 + similarity);
    return invertedScore;
  };

  calculatePearsonCorrelation = (user1, user2) => {
    let sum1 = 0;
    let sum2 = 0;
    let sum1Sq = 0;
    let sum2Sq = 0;
    let pSum = 0;
    let numberOfRatingsInCommon = 0;

    const user2RatingsMap = {}; // hash map to store the ratings of user2
    user2.forEach((rating2) => {
      // key: movieId, value: rating
      user2RatingsMap[rating2.movieId] = rating2.rating;
    });

    user1.forEach((ratingUser1) => {
      if (user2RatingsMap[ratingUser1.movieId]) {
        sum1 += ratingUser1.rating;
        sum2 += user2RatingsMap[ratingUser1.movieId];
        sum1Sq += Math.pow(ratingUser1.rating, 2);
        sum2Sq += Math.pow(user2RatingsMap[ratingUser1.movieId], 2);
        pSum += ratingUser1.rating * user2RatingsMap[ratingUser1.movieId];
        numberOfRatingsInCommon++;
      }
    });

    if (numberOfRatingsInCommon === 0) {
      return 0;
    }

    const num = pSum - (sum1 * sum2) / numberOfRatingsInCommon;
    const den = Math.sqrt(
      (sum1Sq - Math.pow(sum1, 2) / numberOfRatingsInCommon) *
        (sum2Sq - Math.pow(sum2, 2) / numberOfRatingsInCommon)
    );

    const result = num / den;
    return result;
  };

  transposeRatings = async () => {
    // Transpose the dataset to have movies as rows and users as columns
    const ratings = await this.ratingsController.getAllRatings();
    const transposedRatings = {};

    ratings.forEach((rating) => {
      // Create a key for each movieId and store the ratings for each user
      if (!transposedRatings[rating.movieId]) {
        transposedRatings[rating.movieId] = {};
      }
      // Add the userId as a key and the rating as the value for each movieId
      transposedRatings[rating.movieId][rating.userId] = rating.rating;
    });
    return transposedRatings;
  };

  calculateEuclideanDistanceTransposed = (movie1, movie2) => {
    let similarity = 0;
    let commonRatings = 0;

    for (const userId in movie1) {
      if (movie2[userId] !== undefined) {
        similarity += Math.pow(movie1[userId] - movie2[userId], 2);
        commonRatings++;
      }
    }

    if (commonRatings === 0) {
      return 0;
    }
    const invertedScore = 1 / (1 + similarity);
    return invertedScore;
  };

  findMatchingMoviesForMovie = async (movieId) => {
    try {
      const transposedRatings = await this.transposeRatings();

      const movieRatings = transposedRatings[movieId];

      const otherMovies = Object.keys(transposedRatings).filter(
        (otherMovieId) => otherMovieId !== movieId
      );

      const similarities = {};
      for (const otherMovieId of otherMovies) {
        const otherMovieRatings = transposedRatings[otherMovieId];

        const distance = this.calculateEuclideanDistanceTransposed(
          movieRatings,
          otherMovieRatings
        );
        similarities[otherMovieId] = distance;
      }

      const sortedSimilarities = Object.entries(similarities).sort(
        ([_, a], [__, b]) => b - a
      );
      return sortedSimilarities;
    } catch (error) {
      console.error(error);
    }
  };

  getMovieRecommendationsWithItemBased = async (req, res, next) => {
    try {
      const { userId } = req.params;
      const movies = await this.moviesController.getAllMovies();

      const ratings = await this.ratingsController.getAllRatings();

      const moviesSeenByUser = ratings
        .filter((rating) => rating.userId === userId)
        .map((rating) => rating.movieId);

      const moviesNotSeenByUser = movies
        .filter((movie) => !moviesSeenByUser.includes(movie.id))
        .map((movie) => movie.id);

      // find the similar movies for each movie not seen by the user
      const similarMovies = {};
      for (const movieId of moviesNotSeenByUser) {
        const matchingMovies = await this.findMatchingMoviesForMovie(movieId);
        similarMovies[movieId] = matchingMovies;
      }

      // for the movies the user has not seen... fill in the similarity with the movies the user has seen
      const recommendations = [];
      for (const movieId of moviesNotSeenByUser) {
        // Array of [movieId, similarity]
        const similarMoviesForMovie = similarMovies[movieId];
        let weightedSum = 0;
        let similaritySum = 0;

        for (const [otherMovieId, similarity] of similarMoviesForMovie) {
          // if the movies the user has seen include the similar movie we calculated
          if (moviesSeenByUser.includes(otherMovieId)) {
            // we find the rating the user gave to the similar movie
            const rating = ratings.find(
              (r) => r.userId === userId && r.movieId === otherMovieId
            );
            weightedSum += rating.rating * similarity;
            similaritySum += similarity;
          }
        }

        const movieName = await this.moviesController.getMovieName(movieId);

        recommendations.push({
          name: movieName,
          id: movieId,
          score: parseFloat((weightedSum / similaritySum).toFixed(4)),
        });
      }

      const sortedRecommendations = recommendations.sort(
        (a, b) => b.score - a.score
      );

      res.status(200).json(sortedRecommendations);
    } catch (error) {
      next(error);
    }
  };
}
