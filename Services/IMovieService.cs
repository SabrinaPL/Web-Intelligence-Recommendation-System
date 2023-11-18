
using a1_recommendation_system.Models;

namespace a1_recommendation_system.Services;

public interface IMovieService
{
    public Task<List<Movie>> GetAsync();
}