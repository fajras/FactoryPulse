using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Repositories.Implementation
{
    public class SupplierRepository : ISupplierRepository
    {
        private readonly ApplicationDbContext dbContext;

        public SupplierRepository(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        public async Task<Supplier> CreateSupplierAsync(Supplier supplier)
        {
            dbContext.Suppliers.Add(supplier);
            await dbContext.SaveChangesAsync();
            return supplier;
        }

        public async Task<Supplier> GetSupplierByIdAsync(int id)
        {
            return await dbContext.Suppliers
                .Where(s => s.UserID == id)
                .Include(s => s.User) 
                .FirstOrDefaultAsync();
        }

        public async Task<IEnumerable<Supplier>> GetAllSuppliersAsync()
        {
            return await dbContext.Suppliers
                .Include(s => s.User) 
                .ToListAsync();
        }

        public async Task UpdateSupplierAsync(Supplier supplier)
        {
            dbContext.Suppliers.Update(supplier);
            await dbContext.SaveChangesAsync();
        }

        public async Task DeleteSupplierAsync(int id)
        {
            var supplier = await GetSupplierByIdAsync(id);
            if (supplier != null)
            {
                dbContext.Suppliers.Remove(supplier);
                await dbContext.SaveChangesAsync();
            }
        }
    }
}
