using RS1_2024_25.API.Data.Models.Domain;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface ICustomerRepository
    {
        Task<Customer> CreateCustomerAsync(Customer customer);
        Task<Customer> GetCustomerByIdAsync(int id);
        IQueryable<Customer> GetAllCustomersAsync( );
        Task UpdateCustomerAsync(Customer customer);
        Task<bool> DeleteCustomerAsync(int id);
        Task<int> GetCustomerCountAsync();
    }
}
