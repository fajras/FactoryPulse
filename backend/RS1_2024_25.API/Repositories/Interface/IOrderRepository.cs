using RS1_2024_25.API.Data.Models.Domain;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface IOrderRepository
    {
        Task<IEnumerable<Order>> GetAllOrdersAsync(string tenantId);
        Task<Order> GetOrderByIdAsync(int id, string tenantId);
        Task<Order> CreateOrderAsync(Order order);
        Task UpdateOrderAsync(Order order);
        Task<bool> DeleteOrderAsync(int id, string tenantId);
    }

}
