namespace a1_recommendation_system.Utilities;
using System;
using System.Globalization;
using a1_recommendation_system.Models;
using a1_recommendation_system.Services;

public class RecommendationCalculator
{
    private readonly IMovieService movieService;
    private readonly IRatingService ratingService;
    private readonly IUserService userService;
    private List<User>? users;
    private List<Movie>? movies;
    private List<Rating>? ratings;


    public RecommendationCalculator(
        IUserService userService,
        IMovieService movieService,
        IRatingService ratingService)
    {
        this.movieService = movieService;
        this.ratingService = ratingService;
        this.userService = userService;
    }
    public async Task InitializeAsync()
    {
        users = await userService.GetAsync();
        movies = await movieService.GetAsync();
        ratings = await ratingService.GetAsync();
    }

    /// <summary>
    /// Generates a list of movie recommendations based on the specified user and recommendation model.
    /// </summary>
    /// <param name="userId">The ID of the user for whom to generate recommendations.</param>
    /// <param name="model">The recommendation model to use.</param>
    /// <returns>A list of movie recommendations.</returns>
    public async Task<List<Recommendation>> GetRecommendations(RecommendationRequest model)
    {
        var userId = model.UserId ?? "";
        var recommendationModel = model.SimilarityType.ToString();
        await InitializeAsync();
        switch (recommendationModel)
        {
            case "Euclidean":
                return await CalculateEuclideanRecommendations(userId);
            // case "Pearson":
            //     return await CalculatePearsonRecommendations(userId);
            default:
                throw new ArgumentException("Invalid recommendation model or userId.");
        }
    }

    private async Task<List<Recommendation>> CalculateEuclideanRecommendations(string userId)
    {

        var similarityScores = new List<Recommendation>();
        List<UserSimilarity> userSimilaritiesList = new List<UserSimilarity>();

        // A list of ratings for the target user
        var targetUserRatings = new List<Rating>();
        if (ratings != null)
        {
            foreach (var rating in ratings)
            {
                if (rating != null && rating.UserId != null && rating.UserId.Equals(userId))
                {
                    targetUserRatings.Add(rating);
                }
            }
        }

        // A list of users that are not the target user
        var otherUsersRatings = new List<Rating>();
        if (ratings != null)
        {
            foreach (var rating in ratings)
            {
                if (rating != null && rating.UserId != null && !rating.UserId.Equals(userId))
                {
                    otherUsersRatings.Add(rating);
                }
            }
        }

        // Calculate similarity scores with other users
        if (targetUserRatings != null && otherUsersRatings != null)
        {
            userSimilaritiesList = CalculateUserSimilarity(userId, targetUserRatings, otherUsersRatings);
        }

        // Calculate weighted average of ratings from similar users1
        var weightedScores = CalculateWeightedScore(
            userSimilaritiesList,
             targetUserRatings,
              otherUsersRatings,
              ratings,
              movies,
              userId);

        return GenerateRecommendationList(weightedScores, movies);
    }

    /// <summary>
    /// Calculates the similarity between the target user and every other user in the dataset.
    /// </summary>
    /// <param name="userId"></param>
    /// <param name="targetUserRatings"></param>
    /// <param name="otherUserRatings"></param>
    /// <returns> </returns>
    private List<UserSimilarity> CalculateUserSimilarity(
        string userId, List<Rating> targetUserRatings, List<Rating> otherUserRatings)
    {
        var userSimilarityList = new List<UserSimilarity>();

        // Calculate similarity scores with other users
        if (targetUserRatings != null && otherUserRatings != null)
        {
            foreach (var targetRating in targetUserRatings)
            {
                double sumSquares = 0;
                int commonRatings = 0;
                string? targetUserId = "";
                string? similarUserId = "";

                // Calculate Euclidean distance score for each user
                if (targetUserRatings != null && otherUserRatings != null)
                {
                    // Compare target user ratings with every other user
                    foreach (var otherUser in otherUserRatings)
                    {
                        if (targetRating?.MovieId != "" && otherUser.MovieId != "" && targetRating.MovieId.Equals(otherUser.MovieId))
                        {
                            double difference = double.Parse(targetRating?.RatingValue ?? "", CultureInfo.InvariantCulture) - double.Parse(otherUser?.RatingValue ?? "", CultureInfo.InvariantCulture);

                            sumSquares += Math.Pow(difference, 2);

                            targetUserId = targetRating?.UserId;
                            similarUserId = otherUser?.UserId;
                            commonRatings++;
                        }
                    }
                }
                if (commonRatings == 0) continue; // No ratings in common, skip this user

                double? similarity = 1 / (1 + sumSquares);
                userSimilarityList.Add(new UserSimilarity
                {
                    TargetUser = targetUserId,
                    SimilarUser = similarUserId,
                    SimilarityValue = similarity
                });
            }
        }

        return userSimilarityList;
    }

    /// <summary>
    /// Calculate the weighted average of ratings from similar users.
    /// </summary>
    /// <param name="userId"></param>
    /// <returns></returns>
    private List<MovieWeight> CalculateWeightedScore(List<UserSimilarity>? userSimilarity,
    List<Rating>? targetUserRatings,
     List<Rating>? otherUserRatings,
      List<Rating>? ratingItem,
      List<Movie>? movies,
      string userId)
    {
        var moviesNotRatedByUserTarget = new List<Movie>();
        var otherUserRatingsNotRatedByTarget = new List<Rating>();

        List<MovieWeight> moviesWeight = new List<MovieWeight>();
        if (ratingItem != null && targetUserRatings != null && movies != null)
        {
            // A list of movies those the target user NOT rated
            moviesNotRatedByUserTarget = movies
      .Where(movie => movie.MovieId != "" && !targetUserRatings.Any(rating => rating != null && rating.MovieId == movie.MovieId))
      .ToList();
        }

        // A list of ratings for movies not rated by the target user
        otherUserRatingsNotRatedByTarget = otherUserRatings?.
        Where(rating => rating.MovieId != null && moviesNotRatedByUserTarget.Any(movie => movie.MovieId == rating.MovieId)).ToList();

        // Calculate weighted average of ratings from similar users for movies not rated by target user
        foreach (var movie in moviesNotRatedByUserTarget)
        {
            double score = 0;
            foreach (var ratingValue in userSimilarity)
            {
                var movieId = "";
                foreach (var otherUserRating in otherUserRatingsNotRatedByTarget)
                {
                    if (otherUserRating != null && otherUserRating.MovieId != "" && otherUserRating.MovieId.Equals(movie.MovieId))
                    {

                        if (ratingValue != null && otherUserRating != null)
                        {
                            if (otherUserRating != null &&
                            otherUserRating.MovieId != "" &&
                            ratingValue.SimilarUser != null && otherUserRating.UserId.Equals(ratingValue.SimilarUser) &&
                             otherUserRating.MovieId.Equals(otherUserRating.MovieId))
                            {
                                score += double.Parse(otherUserRating?.RatingValue, CultureInfo.InvariantCulture) * ratingValue.SimilarityValue ?? 0;
                                movieId = otherUserRating.MovieId;
                            }
                        }
                    }
                }
                if (score > 0)
                {
                    moviesWeight.Add(new MovieWeight
                    {
                        MovieId = movieId,
                        Weight = score
                    });
                }
            }
        }
        return moviesWeight;
    }

    /// <summary>
    /// Generates a list of recommendations based on the specified movie weights and movie list.
    /// </summary>
    /// <param name="movieWeight"></param>
    /// <param name="movies"></param>
    /// <returns></returns>
    private List<Recommendation> GenerateRecommendationList(List<MovieWeight>? movieWeight
    , List<Movie>? movies)
    {
        List<Recommendation> recommendations = new List<Recommendation>();
        if (movieWeight != null)
        {
            foreach (var movie in movieWeight)
            {
                var movieTitle = movies?.FirstOrDefault(m => m.MovieId == movie.MovieId)?.Title;
                recommendations.Add(new Recommendation
                {
                    MovieId = movie.MovieId,
                    MovieTitle = movieTitle,
                    Score = movie.Weight
                });
            }


        }
        recommendations.OrderByDescending(r => r.Score);
        return recommendations;
    }

}

