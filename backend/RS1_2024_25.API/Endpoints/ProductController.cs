using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;
using Microsoft.OpenApi.Validations;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;
using RS1_2024_25.API.Helper.FirebaseNotification;
using System.Collections;
using System.ComponentModel.DataAnnotations.Schema;
using System.Reflection.Metadata;
using System.Runtime.InteropServices;
using System.Xml.Linq;
using static RS1_2024_25.API.Data.Models.DTO.DocumentDto;
using static RS1_2024_25.API.Data.Models.DTO.MachineDto;
using static RS1_2024_25.API.Data.Models.DTO.ProductDto;


namespace FIT_Api_Example.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController(ApplicationDbContext _db) : ControllerBase
    {
        [HttpPost]
        [Authorize(Roles = "Admin,Cooperator")]
        public async Task<ActionResult<ProductResponse>> PostProduct(ProductRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }
                Product? lastProduct;
                var numberOfRecords = await _db.Products.CountAsync(cancellationToken);
                if (numberOfRecords == 0)
                    lastProduct = null;
                else
                    lastProduct = await _db.Products.OrderByDescending(p => p.ProductID)
                        .FirstOrDefaultAsync(cancellationToken);
                int productid = 0;

                if (lastProduct == null)
                    productid++;
                else
                    productid = lastProduct.ProductID + 1;
                var product = new Product()
                {
                    ProductID = productid,
                    ProductName = request.ProductName,
                    ProductDescription = request.ProductDescription,
                    UnitPrice = request.UnitPrice,
                    Process = request.Process,
                    Category = request.Category,
                    MaterialID = request.MaterialID,
                    MachineID = request.MachineID,
                };

                await _db.Products.AddAsync(product, cancellationToken);


                for (int i = 0; i < request.ProductImages.Length; i++)
                {
                    var productImage = new ProductImage()
                    {

                        ProductID = product.ProductID,
                        Image = Convert.FromBase64String(request.ProductImages[i]),
                    };

                    await _db.ProductImages.AddAsync(productImage, cancellationToken);
                }
                await _db.SaveChangesAsync(cancellationToken);
                return Ok();
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }


        [HttpGet]
        [Authorize(Roles = "Admin,Cooperator,Customer")]
        public async Task<ActionResult<MyPagedList<ProductResponse>>> GetAll([FromQuery] ProductGetAllRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var productsQuery = _db.Products.Include(p => p.ProductImages).AsQueryable();

                var products = productsQuery.Select(p => new ProductResponse
                {
                    ProductID = p.ProductID,
                    ProductName = p.ProductName,
                    ProductDescription = p.ProductDescription,
                    UnitPrice = p.UnitPrice,
                    Process = p.Process,
                    ProductImages = p.ProductImages.Select(i => Convert.ToBase64String(i.Image)).ToArray(),
                    Category = p.Category,
                    MaterialID = p.MaterialID,
                    MachineID = p.MachineID,
                    MachineName = p.Machine.MachineName,
                    MaterialName = p.Material.MaterialName,
                    FacilityID = p.Machine.FacilityID
                });
                var result = await MyPagedList<ProductResponse>.CreateAsync(products, request, cancellationToken);
                return result;
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpGet("all")]
        [Authorize(Roles = "Admin,Cooperator,Customer")]
        public async Task<ActionResult<ProductGetAllResponse[]>> GetAllNoFilter([FromQuery] ProductGetAllRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var productsQuery = _db.Products.Include(p => p.ProductImages).AsQueryable();

                var products = productsQuery.Select(p => new ProductGetAllResponse
                {
                    ProductID = p.ProductID,
                    ProductName = p.ProductName,
                    UnitPrice = p.UnitPrice,
                }).ToArray();
                
                return Ok(products);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpPut("{ProductID}")]
        [Authorize(Roles = "Admin,Cooperator")]
        public async Task<ActionResult<string>> PutProduct(int ProductID, ProductRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }

                var product = await _db.Products.Where(p => p.ProductID == ProductID).FirstOrDefaultAsync(cancellationToken);

                if (product == null)
                    return NotFound();
                product.ProductDescription = request.ProductDescription;
                product.UnitPrice = request.UnitPrice;
                product.Process = request.Process;
                product.Category = request.Category;
                product.MachineID = request.MachineID;
                product.ProductName = request.ProductName;
                product.MaterialID = request.MaterialID;

                if (request.ProductImages.Count() > 0)
                {
                    ProductImage[] productImage;
                    productImage = await _db.ProductImages.Where(p => p.ProductID == ProductID).ToArrayAsync(cancellationToken);

                    foreach (var productImg in productImage)
                    {
                        _db.ProductImages.Remove(productImg);
                    }

                    productImage = new ProductImage[request.ProductImages.Count()];
                    for (int i = 0; i < request.ProductImages.Count(); i++)
                    {
                        productImage[i] = new ProductImage()
                        {
                            ProductID = product.ProductID,
                            Image = Convert.FromBase64String(request.ProductImages[i].ToString()),
                        };
                        await _db.ProductImages.AddAsync(productImage[i], cancellationToken);
                    }
                }
                _db.Products.Update(product);
                await _db.SaveChangesAsync(cancellationToken);
                return Ok();
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }


        [HttpDelete("{ProductID}")]
        [Authorize(Roles = "Admin,Cooperator")]
        public async Task<ActionResult<bool>> DeleteProduct(int ProductID, CancellationToken cancellationToken)
        {
            try
            {
                if (ProductID == 0)
                {
                    return BadRequest("Object doesn't exist with that ID");
                }

                var product = await _db.Products.Where(p => p.ProductID == ProductID)
                    .FirstAsync(cancellationToken) ?? throw new KeyNotFoundException("Product not found");
                var productImages = await _db.ProductImages.Where(p => p.ProductID == ProductID).ToArrayAsync(cancellationToken);


                foreach (var productImage in productImages)
                {
                    _db.ProductImages.Remove(productImage);
                }

                _db.Products.Remove(product);
                await _db.SaveChangesAsync(cancellationToken);

                return Ok(true);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpGet("{ProductID}")]
        [Authorize(Roles = "Admin,Cooperator,Customer")]
        public async Task<ActionResult<ProductResponse>> GetProduct([FromRoute] int ProductID, CancellationToken cancellationToken)
        {
            try
            {
                if (ProductID == 0)
                {
                    return BadRequest("Invalid product ID");
                }

                var product = await _db.Products
                    .Include(p => p.ProductImages)
                    .FirstOrDefaultAsync(p => p.ProductID == ProductID, cancellationToken);

                if (product == null)
                    return NotFound("Product not found");

                var response = new ProductResponse
                {
                    ProductID = product.ProductID,
                    ProductName = product.ProductName,
                    ProductDescription = product.ProductDescription,
                    UnitPrice = product.UnitPrice,
                    Process = product.Process,
                    Category = product.Category,
                    MaterialID = product.MaterialID,
                    MachineID = product.MachineID,
                    MaterialName = product.Material?.MaterialName,
                    MachineName = product.Machine?.MachineName,
                    FacilityID = product.Machine?.FacilityID ?? 0,
                    ProductImages = product.ProductImages.Select(i => Convert.ToBase64String(i.Image)).ToArray()
                };

                return Ok(response);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
    
    public class ProductGetAllRequest : MyPagedRequest
    {
        public bool Status { get; set; }
    }
}