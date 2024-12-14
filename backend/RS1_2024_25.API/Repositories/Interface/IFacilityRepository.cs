using RS1_2024_25.API.Data.Models.Domain;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface IFacilityRepository
    {
        Task<IEnumerable<Facility>> GetAllAsync();
        Task<Facility> GetByIdAsync(int id);
        Task<Facility> CreateAsync(Facility facility);
        Task<Facility> UpdateAsync(Facility facility);
        Task<bool> DeleteAsync(int id);
    }
}
