using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;
using RS1_2024_25.API.Repositories.Interface;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;
using static RS1_2024_25.API.Data.Models.DTO.OrderDetailsDto;
using static RS1_2024_25.API.Data.Models.DTO.OrderDto;

namespace RS1_2024_25.API.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderDetailsController(ApplicationDbContext _db) : ControllerBase
    {
        [HttpGet("{OrderID}")]
        [Authorize(Roles = "Admin,Customer")]
        public async Task<ActionResult<OrderResponse>> GetOrdersDetails([FromRoute] Guid OrderID, CancellationToken cancellationToken)
        {
            try
            {
                var orderDetailsQuery = _db.OrderDetails.Include(OD => OD.Product).Include(OD => OD.Order).AsQueryable();
                var orderDetails = orderDetailsQuery.Select(o => new OrderDetailsResponse()
                {
                    Order = o.Order,
                    OrderDetailID = o.OrderDetailID,
                    OrderID = o.OrderID,
                    UnitPrice = o.UnitPrice,
                    Product = o.Product,
                    ProductID = o.ProductID,
                    Quantity= o.Quantity
                }).Where(o=>o.OrderID==OrderID);
                var result= await orderDetails.ToArrayAsync(cancellationToken);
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

        [HttpPost]
        [Authorize(Roles = "Admin,Customer")]
        public async Task<ActionResult> CreateOrderDetail([FromBody] OrderDetailsRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }
                OrderDetails orderDetails = new OrderDetails()
                {
                     OrderID = request.OrderID,
                     ProductID= request.ProductID,
                     Quantity = request.Quantity,
                     UnitPrice= request.UnitPrice,
                };
                await _db.OrderDetails.AddAsync(orderDetails, cancellationToken);
                await _db.SaveChangesAsync(cancellationToken);
                return Ok("OrderDetail created successfully!");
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
