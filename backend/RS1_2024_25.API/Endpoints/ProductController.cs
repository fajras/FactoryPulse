using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Validations;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;
using RS1_2024_25.API.Helper.FirebaseNotification;
using System.Collections;
using System.ComponentModel.DataAnnotations.Schema;
using System.Reflection.Metadata;
using System.Xml.Linq;
using static RS1_2024_25.API.Data.Models.DTO.DocumentDto;
using static RS1_2024_25.API.Data.Models.DTO.ProductDto;


namespace FIT_Api_Example.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController(ApplicationDbContext _db) : ControllerBase
    {
        [HttpPost]
        public async Task<ActionResult<ProductResponse>> PostProduct(ProductRequest request)
        {
            var product = new Product
            {
                ProductName = request.ProductName,
                ProductDescription = request.ProductDescription,
                ProductImages = request.ProductImages,
                UnitPrice = request.UnitPrice,
                Process = request.Process,
                Category = request.Category,
                MaterialID = request.MaterialID,
                MachineID = request.MachineID,
                ArrayIndex=request.ArrayIndex,
            };

            _db.Products.Add(product);
            await _db.SaveChangesAsync();
           return Ok();
        }
    }
}