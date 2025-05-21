using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Repositories.Implementation
{
    //public class OrderRepository : IOrderRepository
    //{
    //    //private readonly ApplicationDbContext dbContext;

    //    //public OrderRepository(ApplicationDbContext dbContext)
    //    //{
    //    //    this.dbContext = dbContext;
    //    //}

    //    //public async Task<IEnumerable<Order>> GetAllOrdersAsync( )
    //    //{
    //    //    return await dbContext.Orders
    //    //        .ToListAsync();
    //    //}

    //    ////public async Task<Order> GetOrderByIdAsync(int id )
    //    ////{
    //    ////    return await dbContext.Orders
    //    ////        .Where(o =>  o.OrderID == id)
    //    ////        .FirstOrDefaultAsync();
    //    ////}

    //    //public async Task<Order> CreateOrderAsync(Order order)
    //    //{
    //    //    dbContext.Orders.Add(order);
    //    //    await dbContext.SaveChangesAsync();
    //    //    return order;
    //    //}

    //    //public async Task UpdateOrderAsync(Order order)
    //    //{
    //    //    dbContext.Orders.Update(order);
    //    //    await dbContext.SaveChangesAsync();
    //    //}

    //    //public async Task<bool> DeleteOrderAsync(int id)
    //    //{
    //    //    var order = await GetOrderByIdAsync(id);
    //    //    if (order == null)
    //    //        return false;

    //    //    dbContext.Orders.Remove(order);
    //    //    await dbContext.SaveChangesAsync();
    //    //    return true;
    //    //}
    //}
}
