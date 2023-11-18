namespace a1_recommendation_system.Utilities;
using System;
using System.Drawing;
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
    public List<Recommendation> GetRecommendations(RecommendationRequest model)
    {
        var userId = int.Parse(model.UserId ?? "");
        var recommendationModel = model.SimilarityType.ToString();
        switch (recommendationModel)
        {
            case "Euclidean":
                return CalculateEuclideanRecommendations(userId);
            case "Pearson":
                return CalculatePearsonRecommendations(userId);
            default:
                throw new ArgumentException("Invalid recommendation model or userId.");
        }
    }

    private List<Recommendation> CalculateEuclideanRecommendations(int userId)
    {
        var similarityScores = new List<Recommendation>();
        string movieId = "";
        string movieTitle = "";


        var targetUserRatings = ratings?.Where(r => r != null && r.UserId != null && r.UserId.Equals(userId)).ToList();


        var otherUsers = users?.Where(u => u != null && u.UserId != null && !u.UserId.Equals(userId)).ToList();

        if (targetUserRatings != null && otherUsers != null)
            // Compare target user ratings with every other user
            foreach (var otherUser in otherUsers)
            {
                double sumSquares = 0;
                int commonRatings = 0;

                var otherUserRatings = ratings?.Where(r => r.UserId == otherUser.UserId).ToList();

                if (targetUserRatings != null && otherUserRatings != null)
                    foreach (var targetRating in targetUserRatings)
                    {
                        // Check if the other user has rated the same movie
                        var rating = otherUserRatings?.FirstOrDefault(r => r != null && r.MovieId != null && r.MovieId.Equals(targetRating.MovieId));
                        if (rating != null)
                        {
                            sumSquares += Math.Pow(int.Parse(targetRating?.RatingValue ?? "") - int.Parse(rating?.RatingValue ?? ""), 2);
                            commonRatings++;

                            // Set movieId and movieTitle if not already set
                            movieId = targetRating?.MovieId ?? "";
                            movieTitle = movies?.FirstOrDefault(m => m != null && m.MovieId != null && m.MovieId.Equals(movieId))?.Title ?? "";
                        }

                    }

                if (commonRatings == 0) continue; // No ratings in common, jump to next user

                double score = 1 / (1 + sumSquares);

                similarityScores.Add(
                    new Recommendation { MovieTitle = movieTitle, MovieId = movieId, Score = score }
                    );
            }

        // Sort by similarity score descending (higher is more similar)
        similarityScores.Sort((x, y) => y.Score.GetValueOrDefault().CompareTo(x.Score.GetValueOrDefault()));

        return new List<Recommendation>();
    }

    private List<Recommendation> CalculatePearsonRecommendations(int userId)
    {


        return new List<Recommendation>();
    }
}

