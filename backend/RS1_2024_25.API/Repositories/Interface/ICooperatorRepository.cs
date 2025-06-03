using RS1_2024_25.API.Data.Models.Domain;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface ICooperatorRepository
    {
        Task<Cooperator> CreateCooperatorAsync(Cooperator cooperator);
        Task<Cooperator> GetCooperatorByIdAsync(int id);
        IQueryable<Cooperator> GetAllCooperatorsAsync();
        Task UpdateCooperatorAsync(Cooperator cooperator);
        Task<bool> DeleteCooperatorAsync(int id);
        Task<int> GetCooperatorCountAsync();
    }
}
