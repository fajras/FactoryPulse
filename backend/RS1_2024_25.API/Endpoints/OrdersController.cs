using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using static RS1_2024_25.API.Data.Models.DTO.OrderDto;

namespace RS1_2024_25.API.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController(ApplicationDbContext _db) : ControllerBase
    {
        [HttpPost]
        [Authorize(Roles = "Admin,Customer")]
        public async Task<ActionResult> CreateOrder(OrderRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }
                Order order = new Order()
                {
                    OrderID = request.OrderID,
                    CustomerID = request.CustomerID,
                    OrderDate = request.OrderDate,
                    DeliveryDate = request.DeliveryDate,
                    Status = request.Status,
                    TotalAmount = request.TotalAmount,
                    IsAssignedToCooperator = request.IsAssignedToCooperator,
                    AssignedToCooperatorId = request.AssignedToCooperatorId
                };
                await _db.Orders.AddAsync(order, cancellationToken);
                await _db.SaveChangesAsync(cancellationToken);
                return Ok("Order created successfully!");
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        [Authorize(Roles="Admin,Customer")]
        public async Task<ActionResult<OrderResponse[]>> GetOrders(CancellationToken cancellationToken)
        {
            try
            {
                var orders = await _db.Orders.ToArrayAsync(cancellationToken);
                List<OrderResponse> response = new List<OrderResponse>();
                foreach (var order in orders)
                {
                    response.Add(new OrderResponse()
                    {
                        OrderID = order.OrderID,
                        CustomerID = order.CustomerID,
                        CustomerName = order.Customer?.CompanyName,
                        OrderDate = order.OrderDate,
                        DeliveryDate = order.DeliveryDate,
                        Status = order.Status,
                        TotalAmount = order.TotalAmount,
                        IsAssignedToCooperator = order.IsAssignedToCooperator,
                        AssignedToCooperatorId = order.AssignedToCooperatorId
                    });
                }
                return Ok(response);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
