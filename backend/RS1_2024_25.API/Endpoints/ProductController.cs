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
using static RS1_2024_25.API.Data.Models.DTO.MachineDto;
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


        [HttpGet]
        public async Task<ActionResult<ProductResponse>> GetAll()
        {
            var products = await _db.Products.Select(p=> new ProductResponse
            {
                ProductID = p.ProductID,
                ProductName = p.ProductName,
                ProductDescription = p.ProductDescription,
                ProductImages = p.ProductImages,
                UnitPrice = p.UnitPrice,
                Process = p.Process,
                Category = p.Category,
                MaterialID = p.MaterialID,
                MachineID = p.MachineID,
                ArrayIndex = p.ArrayIndex,
            }).ToArrayAsync();
            return Ok(products);
        }

        [HttpPut("{ProductID}/{MaterialID}")]
        public async Task<ActionResult<string>> PutProduct(int ProductID,int MaterialID,ProductRequest request)
        {
            var product = await _db.Products.Where(p => p.ProductID == ProductID && p.MaterialID == MaterialID).FirstOrDefaultAsync();
            if (product == null) 
                return NotFound();
            product.ProductDescription = request.ProductDescription;
            product.ProductImages = request.ProductImages;
            product.UnitPrice = request.UnitPrice;
            product.Process = request.Process;
            product.Category = request.Category;
            product.MachineID = request.MachineID;
            product.ArrayIndex = request.ArrayIndex;
            product.ProductName = request.ProductName;

            _db.Products.Update(product);
            await _db.SaveChangesAsync();
            return Ok();
        }


        [HttpDelete("{ProductID}/{MaterialID}")]
        public async Task<ActionResult<string>> DeleteDocument(int ProductID,int MaterialID)
        {


            var product = await _db.Products.Where(p => p.ProductID == ProductID && p.MaterialID == MaterialID).FirstOrDefaultAsync() ?? throw new KeyNotFoundException("Product not found");

            _db.Products.Remove(product);
            _db.SaveChanges();

            return Ok(product);
        }
    }
}