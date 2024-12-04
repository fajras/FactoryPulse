using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Repositories.Interface;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Endpoints
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrderController : ControllerBase
    {
        private readonly IOrderRepository orderRepository;

        public OrderController(IOrderRepository orderRepository)
        {
            this.orderRepository = orderRepository;
        }

        // GET: api/Order
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Order>>> GetAllOrders()
        {
            var tenantId = Request.Headers["Tenant-ID"].FirstOrDefault();
            if (string.IsNullOrEmpty(tenantId))
                return BadRequest("TenantID is required.");

            var orders = await orderRepository.GetAllOrdersAsync(tenantId);
            return Ok(orders);
        }

        // GET: api/Order/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Order>> GetOrderById(int id)
        {
            var tenantId = Request.Headers["Tenant-ID"].FirstOrDefault();
            if (string.IsNullOrEmpty(tenantId))
                return BadRequest("TenantID is required.");

            var order = await orderRepository.GetOrderByIdAsync(id, tenantId);
            if (order == null)
                return NotFound();

            return Ok(order);
        }

        // POST: api/Order
        [HttpPost]
        public async Task<ActionResult<Order>> CreateOrder([FromBody] CreateOrderDto createOrderDto)
        {
            var tenantId = Request.Headers["Tenant-ID"].FirstOrDefault();
            if (string.IsNullOrEmpty(tenantId))
                return BadRequest("TenantID is required.");

            // Extract CustomerID from the token
            var customerIdClaim = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
            if (customerIdClaim == null)
                return Unauthorized("Customer ID is missing.");

            var customerId = int.Parse(customerIdClaim.Value);

            var newOrder = new Order
            {
                CustomerID = customerId,
                TenantID = tenantId,
                OrderDate = createOrderDto.OrderDate,
                DeliveryDate = createOrderDto.DeliveryDate,
                TotalAmount = createOrderDto.TotalAmount,
                Status = OrderStatus.PendingApproval // Default status
            };

            var createdOrder = await orderRepository.CreateOrderAsync(newOrder);
            return CreatedAtAction(nameof(GetOrderById), new { id = createdOrder.OrderID }, createdOrder);
        }

        // PUT: api/Order/5 (Customer Update)
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateOrder(int id, [FromBody] UpdateOrderDto updateOrderDto)
        {
            var tenantId = Request.Headers["Tenant-ID"].FirstOrDefault();
            if (string.IsNullOrEmpty(tenantId))
                return BadRequest("TenantID is required.");

            var customerIdClaim = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
            if (customerIdClaim == null)
                return Unauthorized("Customer ID is missing.");

            var customerId = int.Parse(customerIdClaim.Value);
            var order = await orderRepository.GetOrderByIdAsync(id, tenantId);

            if (order == null)
                return NotFound("Order not found.");
            if (order.CustomerID != customerId)
                return Forbid("You do not have permission to update this order.");
            if (order.Status != OrderStatus.PendingApproval)
                return BadRequest("You cannot update an order that is already approved.");

            // Update fields allowed for customers
            order.OrderDate = updateOrderDto.OrderDate ?? order.OrderDate;
            order.DeliveryDate = updateOrderDto.DeliveryDate ?? order.DeliveryDate;
            order.TotalAmount = updateOrderDto.TotalAmount ?? order.TotalAmount;

            await orderRepository.UpdateOrderAsync(order);
            return Ok(new { Message = "Order updated successfully.", OrderID = order.OrderID });
        }

        // PUT: api/Order/5/admin (Admin Update)
        [HttpPut("{id}/admin")]
        public async Task<IActionResult> AdminUpdateOrder(int id, [FromBody] AdminUpdateOrderDto adminUpdateOrderDto)
        {
            var tenantId = Request.Headers["Tenant-ID"].FirstOrDefault();
            if (string.IsNullOrEmpty(tenantId))
                return BadRequest("TenantID is required.");

            var roles = User.Claims.Where(c => c.Type == ClaimTypes.Role).Select(c => c.Value).ToList();
            if (!roles.Contains("Admin"))
                return Forbid("Only admins can perform this action.");

            var order = await orderRepository.GetOrderByIdAsync(id, tenantId);
            if (order == null)
                return NotFound("Order not found.");

            // Update fields allowed for admins
            order.Status = adminUpdateOrderDto.Status;
            order.IsAssignedToCooperator = adminUpdateOrderDto.IsAssignedToCooperator;
            order.AssignedToCooperatorId = adminUpdateOrderDto.AssignedToCooperatorId;

            await orderRepository.UpdateOrderAsync(order);
            return Ok(new { Message = "Order updated successfully by admin.", OrderID = order.OrderID });
        }

        // DELETE: api/Order/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteOrder(int id)
        {
            var tenantId = Request.Headers["Tenant-ID"].FirstOrDefault();
            if (string.IsNullOrEmpty(tenantId))
                return BadRequest("TenantID is required.");

            var deleted = await orderRepository.DeleteOrderAsync(id, tenantId);
            if (!deleted)
                return NotFound();

            return NoContent();
        }
    }
}
