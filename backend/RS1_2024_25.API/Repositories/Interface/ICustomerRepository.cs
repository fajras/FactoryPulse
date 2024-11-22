using RS1_2024_25.API.Data.Models.Domain;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface ICustomerRepository
    {
        Task<Customer> CreateCustomerAsync(Customer customer);
        Task<Customer> GetCustomerByIdAsync(int id, string tenantId);
        Task<IEnumerable<Customer>> GetAllCustomersAsync(string tenantId);
        Task UpdateCustomerAsync(Customer customer);
        Task<bool> DeleteCustomerAsync(int id, string tenantId);
    }
}
