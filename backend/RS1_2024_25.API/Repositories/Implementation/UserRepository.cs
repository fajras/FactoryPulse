using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;

namespace RS1_2024_25.API.Repositories.Implementation
{
    public class UserRepository : IUserRepository
    {
        private readonly ApplicationDbContext dbContext;

        public UserRepository(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        public async Task<IEnumerable<User>> GetAllUsersAsync()
        {
            return await dbContext.Users.ToListAsync();
        }

        public async Task<User> GetUserByIdAsync(int userId)
        {
            return await dbContext.Users.FindAsync(userId);
        }

        public async Task<User> CreateUserAsync(User user)
        {
            dbContext.Users.Add(user);
            await dbContext.SaveChangesAsync();
            return user;
        }

        public async Task UpdateUserAsync(User user)
        {
            dbContext.Users.Update(user);
            await dbContext.SaveChangesAsync();
        }

        public async Task DeleteUserAsync(int userId)
        {
            var user = await dbContext.Users.FindAsync(userId);
            if (user != null)
            {
                dbContext.Users.Remove(user);
                await dbContext.SaveChangesAsync();
            }
        }

        public async Task<User?> GetUserByIdentityUserIdAsync(string identityUserId)
        {
            return await dbContext.Users
                .FirstOrDefaultAsync(u => u.IdentityUserId == identityUserId);
        }



    }


}
