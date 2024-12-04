using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Repositories.Implementation
{
    public class CustomerRepository : ICustomerRepository
    {
        private readonly ApplicationDbContext dbContext;

        public CustomerRepository(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        public async Task<Customer> CreateCustomerAsync(Customer customer)
        {
            dbContext.Customers.Add(customer);
            await dbContext.SaveChangesAsync();
            return customer;
        }

        public async Task<Customer> GetCustomerByIdAsync(int id, string tenantId)
        {
            return await dbContext.Customers
                .Include(c => c.User)
                .FirstOrDefaultAsync(c => c.CustomerID == id && c.TenantID == tenantId);
        }

        public async Task<IEnumerable<Customer>> GetAllCustomersAsync(string tenantId)
        {
            return await dbContext.Customers
                .Where(c => c.TenantID == tenantId)
                .Include(c => c.User)
                .ToListAsync();
        }

        public async Task UpdateCustomerAsync(Customer customer)
        {
            dbContext.Customers.Update(customer);
            await dbContext.SaveChangesAsync();
        }

        public async Task<bool> DeleteCustomerAsync(int id, string tenantId)
        {
            var customer = await GetCustomerByIdAsync(id, tenantId);
            if (customer == null)
            {
                return false;
            }

            dbContext.Customers.Remove(customer);
            await dbContext.SaveChangesAsync();
            return true;
        }
    }
}
