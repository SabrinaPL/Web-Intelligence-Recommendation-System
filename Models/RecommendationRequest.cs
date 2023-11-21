namespace a1_recommendation_system.Models;
public class RecommendationRequest
{
    public string? UserId { get; set; }
    public SimilarityType SimilarityType { get; set; }
}