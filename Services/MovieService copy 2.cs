using a1_recommendation_system.Models;

namespace a1_recommendation_system.Services;

public class MovieService
{
    readonly HttpClient HttpClient;
    public MovieService(HttpClient httpClient)
    {
        HttpClient = httpClient;
    }

    public async Task<List<Movie>> Get()
    {
        return await HttpClient.GetFromJsonAsync<List<Movie>>(Environment.GetEnvironmentVariable("MOVIE_API_URL"));
    }
}