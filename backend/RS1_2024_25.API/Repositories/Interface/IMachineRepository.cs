using RS1_2024_25.API.Data.Models.Domain;
using static RS1_2024_25.API.Data.Models.DTO.MachineDto;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface IMachineRepository
    {
        Task<IEnumerable<Machine>> GetAllByFacilityAsync(int facilityId);
        Task<Machine> GetByIdAsync(int id);
        Task<Machine> CreateAsync(Machine machine);
        Task<bool> DeleteAsync(int id);
        Task<IEnumerable<FacilityMachineStatDto>> GetMachineCountPerFacilityAsync();

    }
}
