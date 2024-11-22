using RS1_2024_25.API.Data.Models.Domain;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface ICooperatorRepository
    {
        Task<Cooperator> CreateCooperatorAsync(Cooperator cooperator);
        Task<Cooperator> GetCooperatorByIdAsync(int id, string tenantId);
        Task<IEnumerable<Cooperator>> GetAllCooperatorsAsync(string tenantId);
        Task UpdateCooperatorAsync(Cooperator cooperator);
        Task<bool> DeleteCooperatorAsync(int id, string tenantId);
    }
}
