using System.Text.Json.Serialization;

namespace a1_recommendation_system.Models;

public class Rating
{
    public string? UserId { get; set; }
    public string? MovieId { get; set; }

    [JsonPropertyName("Rating")]
    public string? RatingValue { get; set; }
}
