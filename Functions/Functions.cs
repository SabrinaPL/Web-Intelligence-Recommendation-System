namespace a1_recommendation_system.Functions;

using System.Globalization;
using a1_recommendation_system.Models;


public class Functions
{
    public static List<UserRating> GetUserRating(List<Rating> ratings)
    {
        var userRatings = ratings
           .Where(rating => !string.IsNullOrEmpty(rating.UserId) && rating.RatingValue != null)
           .GroupBy(rating => rating.UserId)
           .Select(group => new UserRating
           {
               UserId = group.Key,
               Ratings = group.Select(rating => new Rating
               {
                   UserId = rating.UserId,
                   RatingValue = rating.RatingValue,
                   MovieId = rating.MovieId
               }).ToList()
           })
           .ToList();
        return userRatings;
    }

    /// <summary>
    /// Generates a list of recommendations based on the specified movie weights and movie list.
    /// </summary>
    /// <param name="movieWeight"></param>
    /// <param name="movies"></param>
    /// <returns></returns>
    public static List<Recommendation> GenerateRecommendationList(List<MovieWeight>? movieWeight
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
                    Score = Math.Round(movie.Weight ?? 0, 4)
                });
            }
        }
        return recommendations = recommendations.OrderByDescending(r => r.Score).ToList();
    }


    /// <summary>
    /// Calculates the similarity between the target user and every other user in the dataset.
    /// </summary>
    /// <param name="userId"></param>
    /// <param name="targetUserRatings"></param>
    /// <param name="otherUserRatings"></param>
    /// <returns> </returns>
    public static List<UserSimilarity> CalculateUserSimilarity(
        string userId,
        List<Rating> targetUserRatings,
        List<UserRating> otherUserRatings)
    {
        var userSimilarityList = new List<UserSimilarity>();

        // Calculate similarity scores with other users
        if (targetUserRatings != null && otherUserRatings != null)
        {
            foreach (var otherUser in otherUserRatings)
            {
                double sumSquares = 0;
                int commonRatings = 0;
                string? targetUserId = "";
                string? similarUserId = "";

                // Compare target user ratings with every other user
                foreach (var otherUserRating in otherUser.Ratings)
                {
                    foreach (var targetRating in targetUserRatings)
                    {
                        if (!string.IsNullOrEmpty(targetRating?.MovieId) &&
                       !string.IsNullOrEmpty(otherUserRating?.MovieId) &&
                       targetRating.MovieId.Equals(otherUserRating?.MovieId))
                        {
                            double difference = double.Parse(targetRating?.RatingValue ?? "", CultureInfo.InvariantCulture) - double.Parse(otherUserRating?.RatingValue ?? "", CultureInfo.InvariantCulture);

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
        return userSimilarityList ?? new List<UserSimilarity>();
    }


    /// <summary>
    /// Calculate the weighted average of ratings from similar users.
    /// </summary>
    /// <param name="userId"></param>
    /// <returns></returns>
    public static List<MovieWeight> CalculateWeightedScore(
        List<UserSimilarity>? userSimilarity,
        List<Rating>? targetUserRatings,
         List<UserRating>? otherUserRatings,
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
        otherUserRatingsNotRatedByTarget = otherUserRatings?
            .SelectMany(user => user.Ratings)
            .Where(rating => rating != null && rating.MovieId != "" && moviesNotRatedByUserTarget.Any(movie => movie.MovieId == rating.MovieId))
            .ToList();

        // Calculate weighted average of ratings from similar users for movies not rated by target user
        if (userSimilarity != null && otherUserRatingsNotRatedByTarget != null && moviesNotRatedByUserTarget != null)
        {
            foreach (var targetNotRated in moviesNotRatedByUserTarget)
            {
                double score = 0;
                var movieId = "";
                var similaritySum = 0.0;
                var totalSimilarity = 0.0;

                foreach (var otherUserRating in otherUserRatingsNotRatedByTarget)
                {
                    if (!otherUserRating.MovieId.Equals(targetNotRated.MovieId)) continue;

                    foreach (var similarRatingValue in userSimilarity)
                    {
                        if (otherUserRating != null &&
                        otherUserRating.MovieId != "" &&
                        otherUserRating.MovieId.Equals(targetNotRated.MovieId) &&
                        otherUserRating.UserId.Equals(similarRatingValue.SimilarUser))
                        {
                            {
                                score += double.Parse(otherUserRating?.RatingValue ?? "", CultureInfo.InvariantCulture) * similarRatingValue.SimilarityValue ?? 0;
                                movieId = otherUserRating?.MovieId;
                                similaritySum += similarRatingValue.SimilarityValue ?? 0;
                            }
                        }
                    }

                }
                if (score > 0)
                {
                    moviesWeight.Add(new MovieWeight
                    {
                        MovieId = movieId,
                        Weight = score / similaritySum
                    });
                }
            }
        }
        return moviesWeight;
    }
}