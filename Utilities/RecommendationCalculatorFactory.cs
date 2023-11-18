using a1_recommendation_system.Services;
using a1_recommendation_system.Utilities;
public class RecommendationCalculatorFactory : IRecommendationCalculatorFactory
{
    private readonly IMovieService movieService;
    private readonly IRatingService ratingService;
    private readonly IUserService userService;

    public RecommendationCalculatorFactory(
        IUserService userService,
        IMovieService movieService,
        IRatingService ratingService
        )
    {
        this.movieService = movieService;
        this.ratingService = ratingService;
        this.userService = userService;
    }
    public async Task<RecommendationCalculator>? CreateAsync()
    {
        return new RecommendationCalculator(userService, movieService, ratingService);
    }
}