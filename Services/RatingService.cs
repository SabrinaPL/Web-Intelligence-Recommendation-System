using a1_recommendation_system.Models;

namespace a1_recommendation_system.Services;

public class RatingService
{
    readonly HttpClient HttpClient;
    public RatingService(HttpClient httpClient)
    {
        HttpClient = httpClient;
    }

    public async Task<List<Rating>> Get()
    {
        return await HttpClient.GetFromJsonAsync<List<Rating>>(Environment.GetEnvironmentVariable("RATING_API_URL"));
    }
}