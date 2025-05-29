using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;
using RS1_2024_25.API.Data.Models.DTO;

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

        public IQueryable<Supplier> GetAllSuppliersAsync()
        {
            return dbContext.Suppliers.Include(c => c.User).AsQueryable();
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

        public async Task<int> GetSupplierCountAsync() => await dbContext.Suppliers.CountAsync();

        public async Task<SupplierNameDto?> GetByUserIdAsync(string userId)
        {
            if (!int.TryParse(userId, out int userIdInt))
                return null;

            var supplier = await dbContext.Suppliers
                .FirstOrDefaultAsync(s => s.UserID == userIdInt);

            if (supplier == null) return null;

            return new SupplierNameDto
            {
                SupplierID = supplier.SupplierID,
                SupplierName = supplier.SupplierName
            };
        }

        public async Task<SupplierNameDto?> GetSupplierByIdentityUserIdAsync(string identityUserId)
        {
            return await dbContext.Suppliers
                .Include(s => s.User)
                .Where(s => s.User.IdentityUserId == identityUserId)
                .Select(s => new SupplierNameDto
                {
                    SupplierID = s.SupplierID,
                    SupplierName = s.SupplierName
                })
                .FirstOrDefaultAsync();
        }


    }
}
