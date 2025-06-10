using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;
using RS1_2024_25.API.Migrations;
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
        [Authorize(Roles = "Admin,Customer,Cooperator")]
        public async Task<ActionResult<OrderResponse>> GetOrdersDetails([FromRoute] Guid OrderID, CancellationToken cancellationToken)
        {
            try
            {
                var orderDetailsQuery = _db.OrderDetails.Include(OD => OD.Product).Include(OD => OD.Order).AsQueryable();
                var orderDetails = orderDetailsQuery.Select(o => new OrderDetailsResponse()
                {
                    OrderID = o.OrderID,
                    UnitPrice = o.UnitPrice,
                    Product = o.Product,
                    ProductID = o.ProductID,
                    Quantity = o.Quantity,
                }).Where(o => o.OrderID == OrderID);
                var result = await orderDetails.ToArrayAsync(cancellationToken);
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

        [HttpPut("{OrderID}/{ProductID}")]
        [Authorize(Roles = "Admin,Customer,Cooperator")]
        public async Task<ActionResult<bool>> CreateOrderDetail([FromRoute] Guid OrderID, [FromRoute] int ProductID, [FromBody] OrderDetailsRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }

                var orderDetail = await _db.OrderDetails.FindAsync(OrderID, ProductID, cancellationToken);
                if (orderDetail != null)
                    return NotFound();

                var unitPrice = await _db.Products.Where(p => p.ProductID == request.ProductID)
                    .Select(p => p.UnitPrice)
                    .FirstOrDefaultAsync(cancellationToken);

                orderDetail.Quantity = request.Quantity;
                orderDetail.UnitPrice = request.Quantity * unitPrice;

                _db.OrderDetails.Update(orderDetail);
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

        [HttpDelete("{OrderID}/{ProductID}")]
        [Authorize(Roles = "Admin,Customer,Cooperator")]
        public async Task<ActionResult<bool>> DeleteOrderDetail([FromRoute] Guid OrderID, [FromRoute] int ProductID, CancellationToken cancellationToken)
        {
            try
            {
                var orderDetail = await _db.OrderDetails.FindAsync(OrderID, ProductID, cancellationToken);
                if (orderDetail == null)
                    return NotFound();
                _db.OrderDetails.Remove(orderDetail);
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

        [HttpPost]
        [Authorize(Roles = "Admin,Customer,Cooperator")]
        public async Task<ActionResult<bool>> CreateOrderDetail([FromBody] OrderDetailsRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }

                var orderDetailFind = await _db.OrderDetails
                    .Where(od => od.OrderID == request.OrderID && od.ProductID == request.ProductID)
                    .FirstOrDefaultAsync(cancellationToken);

                if (orderDetailFind!=null)
                {
                    orderDetailFind.Quantity = request.Quantity;
                    _db.OrderDetails.Update(orderDetailFind);
                    await _db.SaveChangesAsync(cancellationToken);
                    return Ok(true);
                }

                var orderDetail = new OrderDetails()
                {
                    ProductID = request.ProductID,
                    OrderID = request.OrderID,
                    Quantity = request.Quantity,
                    UnitPrice = await _db.Products.Where(p => p.ProductID == request.ProductID)
                        .Select(p => p.UnitPrice)
                        .FirstOrDefaultAsync(cancellationToken)
                };
                _db.OrderDetails.Add(orderDetail);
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
