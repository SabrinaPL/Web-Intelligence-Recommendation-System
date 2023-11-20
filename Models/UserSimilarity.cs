namespace a1_recommendation_system.Models;

public class UserSimilarity
{
    public string? TargetUser { get; set; }
    public string? SimilarUser { get; set; }
    public double? SimilarityValue { get; set; }
}