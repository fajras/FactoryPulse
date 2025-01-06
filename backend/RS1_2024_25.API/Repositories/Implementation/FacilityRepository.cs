using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Repositories.Interface;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Data.Repositories
{
    public class FacilityRepository : IFacilityRepository
    {
        private readonly ApplicationDbContext _context;

        public FacilityRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Facility>> GetAllAsync()
        {
            return await _context.Facilities.ToListAsync();
        }

        public async Task<Facility> GetByIdAsync(int id)
        {
            return await _context.Facilities.FirstOrDefaultAsync(f => f.FacilityID == id);
        }

        public async Task<Facility> CreateAsync(Facility facility)
        {
            facility.Status = true; // Default status
            _context.Facilities.Add(facility);
            await _context.SaveChangesAsync();
            return facility;
        }

        public async Task<Facility> UpdateAsync(Facility facility)
        {
            _context.Facilities.Update(facility);
            await _context.SaveChangesAsync();
            return facility;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var facility = await _context.Facilities.FindAsync(id);
            if (facility == null) return false;

            _context.Facilities.Remove(facility);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
