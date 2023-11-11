using a1_recommendation_system.Models;

namespace a1_recommendation_system.Services;

public class UserService
{
    readonly HttpClient HttpClient;
    public UserService(HttpClient httpClient)
    {
        HttpClient = httpClient;
    }

    public async Task<List<User>> Get()
    {
        return await HttpClient.GetFromJsonAsync<List<User>>(Environment.GetEnvironmentVariable("USER_API_URL"));
    }
}