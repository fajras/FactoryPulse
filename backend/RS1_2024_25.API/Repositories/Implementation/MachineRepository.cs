using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Repositories.Interface;
using static RS1_2024_25.API.Data.Models.DTO.MachineDto;

namespace RS1_2024_25.API.Repositories.Implementation
{
    public class MachineRepository : IMachineRepository
    {
        private readonly ApplicationDbContext _context;

        public MachineRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Machine>> GetAllByFacilityAsync(int facilityId)
        {
            return _context.Machines
            .Where(m => m.FacilityID == facilityId)
            .Select(m => new Machine
                {
                    MachineID = m.MachineID,
                    MachineName = m.MachineName,
                    MachineType = m.MachineType
                })
                .ToList();
        }
        public async Task<Machine> GetByIdAsync(int id)
        {
            return await _context.Machines.FirstOrDefaultAsync(f => f.MachineID == id);
        }
        public async Task<Machine> CreateAsync(Machine machine)
        {
            _context.Machines.Add(machine);
            await _context.SaveChangesAsync();
            return machine;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var machine = await _context.Machines.FindAsync(id);
            if (machine == null) return false;

            _context.Machines.Remove(machine);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<FacilityMachineStatDto>> GetMachineCountPerFacilityAsync()
        {
            return await _context.Facilities
                .Select(f => new FacilityMachineStatDto
                {
                    FacilityID = f.FacilityID,
                    FacilityName = f.FacilityName,
                    MachineCount = _context.Machines.Count(m => m.FacilityID == f.FacilityID)
                })
                .ToListAsync();
        }


    }
}
