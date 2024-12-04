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

        public async Task<Cooperator> GetCooperatorByIdAsync(int id, string tenantId)
        {
            return await dbContext.Cooperators
                .Include(c => c.User)
                .FirstOrDefaultAsync(c => c.CooperatorID == id && c.TenantID == tenantId);
        }

        public async Task<IEnumerable<Cooperator>> GetAllCooperatorsAsync(string tenantId)
        {
            return await dbContext.Cooperators
                .Where(c => c.TenantID == tenantId)
                .Include(c => c.User)
                .ToListAsync();
        }

        public async Task UpdateCooperatorAsync(Cooperator cooperator)
        {
            dbContext.Cooperators.Update(cooperator);
            await dbContext.SaveChangesAsync();
        }

        public async Task<bool> DeleteCooperatorAsync(int id, string tenantId)
        {
            var cooperator = await GetCooperatorByIdAsync(id, tenantId);
            if (cooperator == null)
            {
                return false;
            }

            dbContext.Cooperators.Remove(cooperator);
            await dbContext.SaveChangesAsync();
            return true;
        }
    }
}
