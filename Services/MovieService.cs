using System.Text.Json;
using a1_recommendation_system.Models;

namespace a1_recommendation_system.Services;

public class MovieService : IMovieService
{
    readonly HttpClient HttpClient;
    public MovieService(HttpClient httpClient)
    {
        HttpClient = httpClient;
    }

    public async Task<List<Movie>> GetAsync()
    {
        var movies = new List<Movie>();
        // TODO UNCOMMENT IT FOP SMALL DATASET
        //var response = await HttpClient.GetAsync(Environment.GetEnvironmentVariable("MOVIE_API_SMALL_URL"));

        // TODO COMMENT IT FOP SMALL DATASET
        var response = await HttpClient.GetAsync(Environment.GetEnvironmentVariable("MOVIE_API_URL"));

        if (response.IsSuccessStatusCode)
        {
            var content = await response.Content.ReadAsStringAsync();
            movies = JsonSerializer.Deserialize<List<Movie>>(content);
        }

        return movies ?? new List<Movie>();
    }
}