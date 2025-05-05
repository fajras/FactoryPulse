using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;
using static RS1_2024_25.API.Data.Models.DTO.OrderDto;

namespace RS1_2024_25.API.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController(ApplicationDbContext _db) : ControllerBase
    {
        [HttpPost]
        [Authorize(Roles = "Admin,Customer")]
        public async Task<ActionResult> CreateOrder([FromBody] OrderRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }
                Order order = new Order()
                {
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
        public async Task<ActionResult<MyPagedList<OrderResponse>>> GetOrders([FromQuery] OrderGetAllRequest request,CancellationToken cancellationToken)
        {
            try
            {
                var ordersQuery = _db.Orders.Include(o=> o.Customer).AsQueryable();
                IQueryable<OrderResponse>? orders;
                switch (request.Filter)
                {
                    case OrderFilter.Customer:
                        orders = ordersQuery.Select(o => new OrderResponse
                        {
                            OrderID = o.OrderID,
                            CustomerID = o.CustomerID,
                            CustomerName = o.Customer.CompanyName,
                            OrderDate = o.OrderDate,
                            DeliveryDate = o.DeliveryDate,
                            Status = o.Status,
                            TotalAmount = o.TotalAmount,
                            IsAssignedToCooperator = o.IsAssignedToCooperator,
                            AssignedToCooperatorId = o.AssignedToCooperatorId
                        }).Where(o=> o.Customer.CompanyName.Contains(request.FilterText.ToLower()));
                        break;
                    case OrderFilter.Status:
                        orders = ordersQuery.Select(o => new OrderResponse
                        {
                            OrderID = o.OrderID,
                            CustomerID = o.CustomerID,
                            CustomerName = o.Customer.CompanyName,
                            OrderDate = o.OrderDate,
                            DeliveryDate = o.DeliveryDate,
                            Status = o.Status,
                            TotalAmount = o.TotalAmount,
                            IsAssignedToCooperator = o.IsAssignedToCooperator,
                            AssignedToCooperatorId = o.AssignedToCooperatorId
                        }).Where(o=>o.Status==request.Status);
                        break;
                    case OrderFilter.OrderID:
                        orders = ordersQuery.Select(o => new OrderResponse
                        {
                            OrderID = o.OrderID,
                            CustomerID = o.CustomerID,
                            CustomerName = o.Customer.CompanyName,
                            OrderDate = o.OrderDate,
                            DeliveryDate = o.DeliveryDate,
                            Status = o.Status,
                            TotalAmount = o.TotalAmount,
                            IsAssignedToCooperator = o.IsAssignedToCooperator,
                            AssignedToCooperatorId = o.AssignedToCooperatorId
                        }).Where(o=> o.OrderID.ToString().Contains(request.FilterText));
                        break;
                    default:
                        orders = ordersQuery.Select(o => new OrderResponse
                        {
                            OrderID = o.OrderID,
                            CustomerID = o.CustomerID,
                            CustomerName = o.Customer.CompanyName,
                            OrderDate = o.OrderDate,
                            DeliveryDate = o.DeliveryDate,
                            Status = o.Status,
                            TotalAmount = o.TotalAmount,
                            IsAssignedToCooperator = o.IsAssignedToCooperator,
                            AssignedToCooperatorId = o.AssignedToCooperatorId
                        });
                        break;
                }
                

                var result = await MyPagedList<OrderResponse>.CreateAsync(orders, request, cancellationToken);
                return Ok(result);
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
