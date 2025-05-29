using RS1_2024_25.API.Data.Models.Domain;
using System.Collections.Generic;
using System.Threading.Tasks;
using RS1_2024_25.API.Data.Models.DTO;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface ISupplierRepository
    {
        Task<Supplier> CreateSupplierAsync(Supplier supplier);
        Task<Supplier> GetSupplierByIdAsync(int id); 
        IQueryable<Supplier> GetAllSuppliersAsync(); 
        Task UpdateSupplierAsync(Supplier supplier);
        Task DeleteSupplierAsync(int id);
        Task<int> GetSupplierCountAsync();
        Task<SupplierNameDto?> GetSupplierByIdentityUserIdAsync(string identityUserId);

    }
}
