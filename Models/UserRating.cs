namespace a1_recommendation_system.Models;

public class UserRating
{
    public string UserId { get; set; } = "";
    public List<Rating> Ratings { get; set; } = new List<Rating>();
}