using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Repositories.Implementation
{
    public class CooperatorRepository : ICooperatorRepository
    {
        private readonly ApplicationDbContext dbContext;

        public CooperatorRepository(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        public async Task<Cooperator> CreateCooperatorAsync(Cooperator cooperator)
        {
            dbContext.Cooperators.Add(cooperator);
            await dbContext.SaveChangesAsync();
            return cooperator;
        }

        public async Task<Cooperator> GetCooperatorByIdAsync(int id)
        {
            return await dbContext.Cooperators
                .Include(c => c.User)
                .FirstOrDefaultAsync(c => c.UserID == id);
        }
        public IQueryable<Cooperator> GetAllCooperatorsAsync()
        {
            return dbContext.Cooperators.Include(c => c.User).AsQueryable();
        }

        public async Task UpdateCooperatorAsync(Cooperator cooperator)
        {
            dbContext.Cooperators.Update(cooperator);
            await dbContext.SaveChangesAsync();
        }

        public async Task<bool> DeleteCooperatorAsync(int id )
        {
            var cooperator = await GetCooperatorByIdAsync(id);
            if (cooperator == null)
            {
                return false;
            }

            dbContext.Cooperators.Remove(cooperator);
            await dbContext.SaveChangesAsync();
            return true;
        }
        public async Task<int> GetCooperatorCountAsync() => await dbContext.Cooperators.CountAsync();


    }
}
