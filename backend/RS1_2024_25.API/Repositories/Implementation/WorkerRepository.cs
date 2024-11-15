using RS1_2024_25.API.Data.Models.Domain;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Repositories.Interface;

namespace RS1_2024_25.API.Data.Repositories
{
    public class WorkerRepository : IWorkerRepository
    {
        private readonly ApplicationDbContext dbContext;

        public WorkerRepository(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        public async Task<IEnumerable<Worker>> GetAllWorkersAsync(string tenantId)
        {
            return await dbContext.Workers
                .Where(w => w.TenantID == tenantId)
                .Include(w => w.User)
                .ToListAsync();
        }

        public async Task<Worker> GetWorkerByIdAsync(int id, string tenantId)
        {
            return await dbContext.Workers
                .Where(w => w.TenantID == tenantId && w.WorkerID == id)
                .Include(w => w.User)
                .FirstOrDefaultAsync();
        }

        public async Task<Worker> CreateWorkerAsync(Worker worker)
        {
            dbContext.Workers.Add(worker);
            await dbContext.SaveChangesAsync();
            return worker;
        }

        public async Task<Worker> UpdateWorkerAsync(Worker worker)
        {
            dbContext.Workers.Update(worker);
            await dbContext.SaveChangesAsync();
            return worker;
        }

        public async Task<bool> DeleteWorkerAsync(int id, string tenantId)
        {
            var worker = await GetWorkerByIdAsync(id, tenantId);
            if (worker == null) return false;

            dbContext.Workers.Remove(worker);
            await dbContext.SaveChangesAsync();
            return true;
        }
    }
}
