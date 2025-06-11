using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Data.Models.Enums;
using RS1_2024_25.API.Helper;
using RS1_2024_25.API.Helper.FirebaseNotification;
using System.Reflection.Metadata;
using System.Security.Claims;
using static RS1_2024_25.API.Data.Models.DTO.OrderDto;

namespace RS1_2024_25.API.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController(ApplicationDbContext _db) : ControllerBase
    {
        [HttpPost]
        [Authorize(Roles = "Admin,Customer")]
        public async Task<ActionResult<OrderResponse>> CreateOrder([FromBody] OrderRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }

                var user = await _db.Users.Where(u => u.IdentityUserId == request.UserID).FirstOrDefaultAsync(cancellationToken);

                if (user == null)
                {
                    return NotFound($"User with ID '{request.UserID}' not found.");
                }

                var customer = await _db.Customers.Where(c=> c.UserID==user.UserID).FirstOrDefaultAsync(cancellationToken);

                if (customer == null)
                {
                    Customer? newCustomer = new Customer()
                    {
                        UserID=user.UserID,
                        CompanyName=user.FirstName,
                        CustomerIdNumber = "NOT SET",
                    };

                    await _db.Customers.AddAsync(newCustomer,cancellationToken);
                    await _db.SaveChangesAsync(cancellationToken);

                    request.CustomerID = newCustomer.CustomerID;
                }
                else
                    request.CustomerID = customer.CustomerID;

                Order order = new Order()
                {
                    CustomerID = request.CustomerID,
                    OrderDate = request.OrderDate,
                    DeliveryDate = request.DeliveryDate,
                    Status = request.Status,
                    TotalAmount = request.TotalAmount,
                    IsAssignedToCooperator = request.IsAssignedToCooperator,
                    AssignedToCooperatorId = request.AssignedToCooperatorId,
                    LocationID = request.LocationID,
                };

                string title = "New order has been created!";
                string body = "Order: " + order.OrderID;

                if (order.IsAssignedToCooperator)
                    await FirebaseNotificationSender.SendNotificationAsync("Cooperator", title, body);
                else
                    await FirebaseNotificationSender.SendNotificationAsync("Admin", title, body);

                var response = new OrderResponse()
                {
                    CustomerID = order.CustomerID,
                    OrderDate = order.OrderDate,
                    DeliveryDate = order.DeliveryDate,
                    Status = order.Status,
                    TotalAmount = order.TotalAmount,
                    IsAssignedToCooperator = order.IsAssignedToCooperator,
                    AssignedToCooperatorId = order.AssignedToCooperatorId,
                    LocationID = order.LocationID,
                };

                await _db.Orders.AddAsync(order, cancellationToken);
                await _db.SaveChangesAsync(cancellationToken);
                return Ok(order);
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
        [Authorize(Roles = "Admin,Customer,Cooperator")]
        public async Task<ActionResult<MyPagedList<OrderResponse>>> GetOrders([FromQuery] OrderGetAllRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var ordersQuery = _db.Orders
             .Include(o => o.Customer)
             .Include(o => o.OrderDetails)
             .Include(o => o.Location)
             .AsQueryable();

                if (User.IsInRole("Customer"))
                {
                    var customerIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                    if (!string.IsNullOrEmpty(customerIdClaim))
                    {
                        var user = await _db.Users.Where(u => u.IdentityUserId == customerIdClaim).FirstOrDefaultAsync(cancellationToken);
                        var customer = await _db.Customers.Where(c => c.UserID == user.UserID).FirstOrDefaultAsync(cancellationToken);
                        ordersQuery = ordersQuery.Where(o => o.CustomerID == customer.CustomerID).AsQueryable(); 
                    }
                }

                if (User.IsInRole("Cooperator"))
                {
                    var cooperatorIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

                    if (!string.IsNullOrEmpty(cooperatorIdClaim))
                    {
                        var user = await _db.Users.Where(u => u.IdentityUserId.Contains(cooperatorIdClaim)).FirstOrDefaultAsync(cancellationToken);
                        if (user != null)
                        {
                                ordersQuery = ordersQuery
                                    .Where(o => o.AssignedToCooperatorId == user.UserID).AsQueryable();
                        }
                    }
                }

                // Apply filters
                if (request.Filter == OrderFilter.Customer)
                {
                    if (request.FilterText == "empty") 
                        request.FilterText = "";
                    var filterText = request.FilterText.ToLower();
                    ordersQuery = ordersQuery.Where(o => o.Customer.CompanyName.ToLower().Contains(filterText));
                }
                else if (request.Filter == OrderFilter.Status && request.Status != OrderStatus.NoStatus)
                {
                    ordersQuery = ordersQuery.Where(o => o.Status == request.Status);
                }
                else if (request.Filter == OrderFilter.OrderID && request.FilterText!="empty")
                {
                    ordersQuery = ordersQuery.Where(o => o.OrderID.ToString().Contains(request.FilterText));
                }

                // Common projection
                var orders = ordersQuery.Select(o => new OrderResponse
                {
                    OrderID = o.OrderID,
                    CustomerID = o.CustomerID,
                    CustomerName = o.Customer.CompanyName,
                    OrderDate = o.OrderDate,
                    DeliveryDate = o.DeliveryDate,
                    Status = o.Status,
                    TotalAmount = o.OrderDetails.Sum(d => d.Quantity * d.UnitPrice),
                    IsAssignedToCooperator = o.IsAssignedToCooperator,
                    AssignedToCooperatorId = o.AssignedToCooperatorId,
                    Location = o.Location,
                    LocationID = o.LocationID,
                });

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

        [HttpPut("{OrderID}")]
        [Authorize(Roles = "Admin,Customer,Cooperator")]
        public async Task<ActionResult<OrderResponse>> UpdateOrder([FromRoute]Guid OrderID, [FromBody] OrderRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }
                var order = await _db.Orders.FindAsync(OrderID, cancellationToken);
                if (order == null)
                    return NotFound();
                order.OrderDate = request.OrderDate;
                order.DeliveryDate = request.DeliveryDate;
                order.Status = request.Status;
                order.TotalAmount = request.TotalAmount;
                order.IsAssignedToCooperator = request.IsAssignedToCooperator;
                order.AssignedToCooperatorId = request.AssignedToCooperatorId;
                order.LocationID = request.LocationID;
                _db.Orders.Update(order);
                await _db.SaveChangesAsync(cancellationToken);

                string title = "Order is transfered to you";
                string body = "Order: " + OrderID;

                if (order.IsAssignedToCooperator)
                    await FirebaseNotificationSender.SendNotificationAsync("Cooperator", title, body);

                return Ok(new OrderResponse
                {
                    CustomerID = order.CustomerID,
                    OrderDate = order.OrderDate,
                    DeliveryDate = order.DeliveryDate,
                    Status = order.Status,
                    TotalAmount = order.TotalAmount,
                    IsAssignedToCooperator = order.IsAssignedToCooperator,
                    AssignedToCooperatorId = order.AssignedToCooperatorId,
                    LocationID = order.LocationID,
                    Location = order.Location,
                    OrderID = order.OrderID,
                    CustomerName = order.Customer?.CompanyName,
                });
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

        [HttpDelete("{OrderID}")]
        [Authorize(Roles = "Admin,Cooperator")]
        public async Task<ActionResult<bool>> DeleteOrder([FromRoute] Guid OrderID, CancellationToken cancellationToken)
        {
            try
            {
                var order = await _db.Orders.FindAsync(OrderID, cancellationToken);
                if (order == null)
                    return NotFound();
                _db.Orders.Remove(order);
                await _db.SaveChangesAsync(cancellationToken);
                return Ok(true);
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
