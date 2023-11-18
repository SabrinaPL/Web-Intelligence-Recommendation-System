using a1_recommendation_system.Utilities;

public interface IRecommendationCalculatorFactory
{
    Task<RecommendationCalculator> CreateAsync();
}
