using RS1_2024_25.API.Data.Models.Domain;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface IWorkerRepository
    {
        Task<IEnumerable<Worker>> GetAllWorkersAsync( );
        Task<Worker> GetWorkerByIdAsync(int id);
        Task<Worker> CreateWorkerAsync(Worker worker);
        Task<Worker> UpdateWorkerAsync(Worker worker);
        Task<bool> DeleteWorkerAsync(int id);
    }
}

