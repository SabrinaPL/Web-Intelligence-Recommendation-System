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
            case "Pearson":
                return await CalculatePearsonRecommendations(userId);
            default:
                throw new ArgumentException("Invalid recommendation model or userId.");
        }
    }

    private async Task<List<Recommendation>> CalculateEuclideanRecommendations(string userId)
    {

        // Dictionary to hold user similarity scores
        var userSimilarities = new Dictionary<string, double>();
        // Dictionary to hold combined ratings based on similarity
        var weightedRatings = new Dictionary<string, (double totalWeight, double scoreSum)>();
        var similarityScores = new List<Recommendation>();
        string movieId = "";
        string movieTitle = "";

        // A list of ratings for the target user
        var targetUserRatings = ratings?.Select(u => u).Distinct().Where(UserId => UserId != null && UserId.Equals(userId));

        // A list of users that are not the target user
        var otherUsersRatings = ratings?.Select(u => u).Distinct().Where(UserId => UserId != null && !UserId.Equals(userId));

        // Calculate similarity scores with other users
        if (targetUserRatings != null && otherUsersRatings != null)
        {
            foreach (var otherUser in otherUsersRatings)
            {
                double sumSquares = 0;
                int commonRatings = 0;

                // Calculate Euclidean distance score for each user
                if (targetUserRatings != null && otherUsersRatings != null)
                {
                    // Compare target user ratings with every other user
                    foreach (var targetRating in targetUserRatings)
                    {
                        // Check if the other user has rated the same movie
                        var rating = otherUsersRatings?.FirstOrDefault(r => r != null && r.MovieId != null && r.MovieId.Equals(targetRating.MovieId));
                        if (rating != null)
                        {
                            double difference = double.Parse(targetRating?.RatingValue ?? "", CultureInfo.InvariantCulture) - double.Parse(rating?.RatingValue ?? "", CultureInfo.InvariantCulture);
                            sumSquares += Math.Pow(difference, 2);

                        }

                    }
                }
                // if (commonRatings == 0) continue; // No ratings in common, jump to next user

                double score = 1 / (1 + sumSquares);
                userSimilarities[otherUser.UserId ?? ""] = score;
            }
        }

        // Aggregate ratings from other similar users
        foreach (var otherUserId in userSimilarities.Keys)
        {
            var similarity = userSimilarities[otherUserId];

            // Get ratings for other user
            var otherUserRatings = ratings?.Where(r => r.UserId == otherUserId && !targetUserRatings.Any(tr => tr.MovieId == r.MovieId)).ToList();

            foreach (var rating in otherUserRatings)
            {
                if (string.IsNullOrWhiteSpace(rating.MovieId)) continue;
                weightedRatings[rating.MovieId] = (0, 0);

                double score = double.Parse(rating?.RatingValue, CultureInfo.InvariantCulture);
                weightedRatings[rating.MovieId] = (
                    weightedRatings[rating.MovieId].totalWeight + similarity,
                    weightedRatings[rating.MovieId].scoreSum + score * similarity
                );
            }
        }

        // Convert weighted ratings to recommendations
        var recommendations = weightedRatings.Select(kvp =>
        {
            var movie = movies.FirstOrDefault(m => m.MovieId == kvp.Key);
            return new Recommendation
            {
                MovieTitle = movie?.Title,
                MovieId = movie?.MovieId,
                Score = kvp.Value.scoreSum / kvp.Value.totalWeight
            };
        })
        .Where(r => r.Score.HasValue && r.Score > 0) // Filter out non-rated movies
        .OrderByDescending(r => r.Score)
        .ToList();

        return recommendations;
    }

    private async Task<List<Recommendation>> CalculatePearsonRecommendations(string userId)
    {


        return new List<Recommendation>();
    }
}

