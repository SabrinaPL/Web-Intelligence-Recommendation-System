
using a1_recommendation_system.Models;

namespace a1_recommendation_system.Services;
public interface IUserService
{
    public Task<List<User>> GetAsync();

}