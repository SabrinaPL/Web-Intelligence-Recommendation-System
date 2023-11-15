using System.Text.Json;
using a1_recommendation_system.Models;

namespace a1_recommendation_system.Services;

public class UserService
{
    readonly HttpClient HttpClient;
    public UserService(HttpClient httpClient)
    {
        HttpClient = httpClient;
    }

    public async Task<List<User>> GetAsync()
    {
        var response = await HttpClient.GetAsync(Environment.GetEnvironmentVariable("USER_API_SMALL_URL"));

        var content = await response.Content.ReadAsStringAsync();
        var users = JsonSerializer.Deserialize<List<User>>(content);

        return users ?? new List<User>();
    }
}