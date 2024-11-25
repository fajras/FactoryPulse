using RS1_2024_25.API.Data.Models.Domain;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Repositories.Interface;

namespace RS1_2024_25.API.Repositories.Implementation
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
            var existingWorker = await dbContext.Workers
                .Where(w => w.TenantID == worker.TenantID && w.WorkerID == worker.WorkerID)
                .FirstOrDefaultAsync();

            if (existingWorker == null)
            {
                return null;
            }

            existingWorker.Position = worker.Position;
            existingWorker.User.FirstName = worker.User.FirstName;
            existingWorker.User.LastName = worker.User.LastName;
            existingWorker.User.Email = worker.User.Email;
            existingWorker.User.PhoneNumber = worker.User.PhoneNumber;
            existingWorker.User.Status = worker.User.Status;
            existingWorker.User.LocationID = worker.User.LocationID;

            dbContext.Workers.Update(existingWorker);
            await dbContext.SaveChangesAsync();

            return existingWorker;
        }

        public async Task<bool> DeleteWorkerAsync(int id, string tenantId)
        {
            var worker = await dbContext.Workers
                .Where(w => w.TenantID == tenantId && w.WorkerID == id)
                .FirstOrDefaultAsync();

            if (worker == null)
            {
                return false;
            }

            dbContext.Workers.Remove(worker);
            await dbContext.SaveChangesAsync();
            return true;
        }
    }
}
