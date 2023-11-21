namespace a1_recommendation_system.Services;

using System.Text.Json;
using a1_recommendation_system.Models;

public class UserService : IUserService
{
    readonly HttpClient HttpClient;
    public UserService(HttpClient httpClient)
    {
        HttpClient = httpClient;
    }

    public async Task<List<User>> GetAsync()
    {
        var users = new List<User>();
        // TODO UNCOMMENT IT FOP SMALL DATASET
        // var url = Environment.GetEnvironmentVariable("USER_API_SMALL_URL");

        // TODO COMMENT IT FOP SMALL DATASET
        var url = Environment.GetEnvironmentVariable("USER_API_URL");
        var response = await HttpClient.GetAsync(url);


        if (response.IsSuccessStatusCode)
        {
            var content = await response.Content.ReadAsStringAsync();
            users = JsonSerializer.Deserialize<List<User>>(content);
        }

        return users ?? new List<User>();
    }
}