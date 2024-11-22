using RS1_2024_25.API.Data.Models.Domain;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface ISupplierRepository
    {
        Task<Supplier> CreateSupplierAsync(Supplier supplier);
        Task<Supplier> GetSupplierByIdAsync(int id, string tenantId); 
        Task<IEnumerable<Supplier>> GetAllSuppliersAsync(string tenantId); 
        Task UpdateSupplierAsync(Supplier supplier);
        Task DeleteSupplierAsync(int id, string tenantId);
    }
}
