
using a1_recommendation_system.Models;

namespace a1_recommendation_system.Services;

public interface IRatingService
{
    public Task<List<Rating>> GetAsync();

}