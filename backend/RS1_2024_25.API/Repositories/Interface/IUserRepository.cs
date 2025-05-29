using RS1_2024_25.API.Data.Models.Domain;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface IUserRepository
    {
        
            Task<IEnumerable<User>> GetAllUsersAsync();
            Task<User> GetUserByIdAsync(int userId);
            Task<User> CreateUserAsync(User user);
            Task UpdateUserAsync(User user);
            Task DeleteUserAsync(int userId);
            Task<User?> GetUserByIdentityUserIdAsync(string identityUserId);


    }
}
