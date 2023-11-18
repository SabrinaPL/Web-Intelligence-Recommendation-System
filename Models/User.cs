using System.Text.Json.Serialization;

namespace a1_recommendation_system.Models;
public class User
{
    [JsonPropertyName("id")]
    public int Id { get; set; }
    public string? UserId { get; set; }
    public string? Name { get; set; }
}