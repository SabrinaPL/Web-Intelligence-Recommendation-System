namespace a1_recommendation_system.Models;

public class Rating
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int MovieId { get; set; }

    public int RatingValue { get; set; }
}
