using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Repositories.Interface;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using static RS1_2024_25.API.Repositories.Interface.IMaterialRepository;

namespace RS1_2024_25.API.Data.Repositories
{
    public class MaterialRepository : IMaterialRepository
    {
        private readonly ApplicationDbContext _context;

        public MaterialRepository(ApplicationDbContext context)
        {
            _context = context;
        }
        public IQueryable<Material> GetAllAsync()
        {
            return _context.Materials.AsQueryable();
        }

        public async Task<Material> GetByIdAsync(int id)
        {
            return await _context.Materials.FindAsync(id);
        }

        public async Task<Material> AddAsync(Material material)
        {
            _context.Materials.Add(material);
            await _context.SaveChangesAsync();
            return material;
        }

        public async Task<Material> UpdateQuantityAsync(int id, decimal quantityAvailable)
        {
            var material = await _context.Materials.FindAsync(id);

            if (material != null)
            {
                material.QuantityAvailable = quantityAvailable;
                material.Status = quantityAvailable > 0;
                await _context.SaveChangesAsync();
            }

            return material;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var material = await _context.Materials.FindAsync(id);
            if (material == null) return false;

            _context.Materials.Remove(material);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<Material>> GetLowStockMaterialsAsync()
        {
            return await _context.Materials
                .Where(m => m.QuantityAvailable <= m.ReorderLevel)
                .ToListAsync();
        }
    }
}
