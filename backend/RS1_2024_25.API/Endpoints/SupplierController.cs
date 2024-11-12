using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Repositories.Implementation;
using RS1_2024_25.API.Repositories.Interface;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Endpoints
{
    [ApiController]
    [Route("api/[controller]")]
    public class SupplierController : ControllerBase
    {
        private readonly ISupplierRepository supplierRepository;

        public SupplierController(ISupplierRepository supplierRepository)
        {
            this.supplierRepository = supplierRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<SupplierDto>>> GetAllSuppliers()
        {
            var suppliers = await supplierRepository.GetAllSuppliersAsync();

            var supplierDtos = suppliers.Select(supplier => new SupplierDto
            {
                SupplierID = supplier.SupplierID,
                UserID = supplier.UserID,
                SupplierName = supplier.SupplierName,
                SupplierIdNumber = supplier.SupplierIdNumber,
                FirstName = supplier.User?.FirstName,
                LastName = supplier.User?.LastName,
                Email = supplier.User?.Email,
                PhoneNumber = supplier.User?.PhoneNumber,
                Status = supplier.User?.Status ?? false,
                LocationID = supplier.User?.LocationID ?? 0
            }).ToList();

            return Ok(supplierDtos);
        }


        [HttpGet("{id}")]
        public async Task<ActionResult<SupplierDto>> GetSupplierById(int id)
        {
            var supplier = await supplierRepository.GetSupplierByIdAsync(id);
            if (supplier == null)
            {
                return NotFound();
            }

            var supplierDto = new SupplierDto
            {
                SupplierID = supplier.SupplierID,
                UserID = supplier.UserID,
                SupplierName = supplier.SupplierName,
                SupplierIdNumber = supplier.SupplierIdNumber,
                FirstName = supplier.User?.FirstName,
                LastName = supplier.User?.LastName,
                Email = supplier.User?.Email,
                PhoneNumber = supplier.User?.PhoneNumber,
                Status = supplier.User?.Status ?? false,
                LocationID = supplier.User?.LocationID ?? 0
            };

            return Ok(supplierDto);
        }


        [HttpPost]
        public async Task<ActionResult> CreateSupplier([FromBody] CreateSupplierDto supplierDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var supplier = new Supplier
            {
                User = new User
                {
                    FirstName = supplierDto.FirstName,
                    LastName = supplierDto.LastName,
                    Email = supplierDto.Email,
                    PasswordHash = supplierDto.Password,
                    RoleID = 5, 
                    PhoneNumber = supplierDto.PhoneNumber,
                    Status = true,
                    LocationID = supplierDto.LocationID
                },
                SupplierName = supplierDto.SupplierName,
                SupplierIdNumber = supplierDto.SupplierIdNumber
            };

            await supplierRepository.CreateSupplierAsync(supplier);

            return CreatedAtAction(nameof(GetSupplierById), new { id = supplier.SupplierID }, supplier);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateSupplier(int id, EditSupplierDto supplierDto)
        {
            var existingSupplier = await supplierRepository.GetSupplierByIdAsync(id);
            if (existingSupplier == null)
            {
                return NotFound();
            }

            existingSupplier.SupplierName = supplierDto.SupplierName;
            existingSupplier.SupplierIdNumber = supplierDto.SupplierIdNumber;

            existingSupplier.User.FirstName = supplierDto.FirstName;
            existingSupplier.User.LastName = supplierDto.LastName;
            existingSupplier.User.Email = supplierDto.Email;
            existingSupplier.User.PhoneNumber = supplierDto.PhoneNumber;
            existingSupplier.User.Status = supplierDto.Status;

            await supplierRepository.UpdateSupplierAsync(existingSupplier);
            return Ok(supplierDto);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSupplier(int id)
        {
            await supplierRepository.DeleteSupplierAsync(id);
            return NoContent();
        }
    }
}
