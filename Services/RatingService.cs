using System.Text.Json;
using a1_recommendation_system.Models;

namespace a1_recommendation_system.Services;

public class RatingService : IRatingService
{
    readonly HttpClient HttpClient;
    public RatingService(HttpClient httpClient)
    {
        HttpClient = httpClient;
    }

    public async Task<List<Rating>> GetAsync()
    {
        // TODO UNCOMMENT IT FOP SMALL DATASET
        //var response = await HttpClient.GetAsync(Environment.GetEnvironmentVariable("RATING_API_SMALL_URL"));

        // TODO COMMENT IT FOP SMALL DATASET
        var response = await HttpClient.GetAsync(Environment.GetEnvironmentVariable("RATING_API_URL"));

        var content = await response.Content.ReadAsStringAsync();
        var ratings = JsonSerializer.Deserialize<List<Rating>>(content);
        // TODO COMMENT IT FOP SMALL DATASET
        response = await HttpClient.GetAsync(Environment.GetEnvironmentVariable("RATING_100_API_URL"));
        content = await response.Content.ReadAsStringAsync();
        if (ratings != null)
        {
            var deserializedRatings = JsonSerializer.Deserialize<List<Rating>>(content);

            // TODO COMMENT IT FOP SMALL DATASET
            if (deserializedRatings != null)
            {
                ratings.AddRange(deserializedRatings);
            }
        }
        return ratings ?? new List<Rating>();
    }
}