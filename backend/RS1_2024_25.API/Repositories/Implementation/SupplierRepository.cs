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

        public async Task<Supplier> GetSupplierByIdAsync(int id, string tenantId)
        {
            return await dbContext.Suppliers
                .Include(s => s.User)
                .FirstOrDefaultAsync(s => s.SupplierID == id && s.TenantID == tenantId); // Dodano filtriranje po TenantID
        }

        public async Task<IEnumerable<Supplier>> GetAllSuppliersAsync(string tenantId)
        {
            return await dbContext.Suppliers
                .Include(s => s.User)
                .Where(s => s.TenantID == tenantId) // Dodano filtriranje po TenantID
                .ToListAsync();
        }

        public async Task UpdateSupplierAsync(Supplier supplier)
        {
            dbContext.Suppliers.Update(supplier);
            await dbContext.SaveChangesAsync();
        }

        public async Task DeleteSupplierAsync(int id, string tenantId)
        {
            var supplier = await GetSupplierByIdAsync(id, tenantId);
            if (supplier != null)
            {
                dbContext.Suppliers.Remove(supplier);
                await dbContext.SaveChangesAsync();
            }
        }
    }
}
