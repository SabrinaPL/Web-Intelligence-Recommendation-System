namespace a1_recommendation_system.Utilities;
using System;
using a1_recommendation_system.Models;
using a1_recommendation_system.Services;
using a1_recommendation_system.Functions;


public class RecommendationCalculator
{
    private readonly IMovieService movieService;
    private readonly IRatingService ratingService;
    private readonly IUserService userService;
    private List<User>? users;
    private List<Movie>? movies;
    private List<Rating>? ratings;
    private List<UserRating>? userRatings;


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
        userRatings = Functions.GetUserRating(ratings);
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
        // Join ratings and movies to get a list of ratings with movie titles for each user

        var similarityScores = new List<Recommendation>();
        List<UserSimilarity> userSimilaritiesList = new List<UserSimilarity>();

        // A list of ratings for the target user
        var targetUserRatings = userRatings?.FirstOrDefault(user => user.UserId == userId)?.Ratings;

        // A list of users that are not the target user
        var otherUsersRatings = userRatings?.Where(user => user.UserId != userId).ToList();

        // Calculate similarity scores with other users
        if (targetUserRatings != null && otherUsersRatings != null)
        {
            userSimilaritiesList = Functions.CalculateUserSimilarity(userId, targetUserRatings, otherUsersRatings);
        }

        // Calculate weighted average of ratings from similar users1
        var weightedScores = Functions.CalculateWeightedScore(
            userSimilaritiesList,
             targetUserRatings,
              otherUsersRatings,
              ratings,
              movies,
              userId);

        return Functions.GenerateRecommendationList(weightedScores, movies);
    }
}