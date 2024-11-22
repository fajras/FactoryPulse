using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Repositories.Implementation;
using RS1_2024_25.API.Repositories.Interface;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Endpoints
{
    [ApiController]
    [Route("api/[controller]")]
    public class SupplierController : ControllerBase
    {
        private readonly ISupplierRepository supplierRepository;
        private readonly UserManager<IdentityUser> userManager;
        private readonly IPasswordHasher<User> passwordHasher;

        public SupplierController(
            ISupplierRepository supplierRepository,
            UserManager<IdentityUser> userManager,
            IPasswordHasher<User> passwordHasher)
        {
            this.supplierRepository = supplierRepository;
            this.userManager = userManager;
            this.passwordHasher = passwordHasher;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<SupplierDto>>> GetAllSuppliers([FromQuery] string tenantId)
        {
            if (string.IsNullOrWhiteSpace(tenantId))
            {
                return BadRequest("TenantID is required.");
            }

            var suppliers = await supplierRepository.GetAllSuppliersAsync(tenantId);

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
        public async Task<ActionResult<SupplierDto>> GetSupplierById(int id, [FromQuery] string tenantId)
        {
            if (string.IsNullOrWhiteSpace(tenantId))
            {
                return BadRequest("TenantID is required.");
            }

            var supplier = await supplierRepository.GetSupplierByIdAsync(id, tenantId);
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

            // Postavi TenantID na 'supplier' direktno
            string tenantId = "supplier";

            // Step 1: Create User (for identity and password hashing)
            var user = new IdentityUser
            {
                UserName = $"{supplierDto.FirstName}.{supplierDto.LastName}",
                Email = supplierDto.Email?.Trim()
            };
            var identityResult = await userManager.CreateAsync(user, supplierDto.Password);

            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }

            // Step 2: Assign Role
            identityResult = await userManager.AddToRoleAsync(user, "Supplier");
            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }

            // Step 3: Save Supplier data including User as a navigation property
            var supplier = new Supplier
            {
                User = new User
                {
                    FirstName = supplierDto.FirstName,
                    LastName = supplierDto.LastName,
                    Email = supplierDto.Email,
                    PhoneNumber = supplierDto.PhoneNumber,
                    Status = true,
                    LocationID = supplierDto.LocationID,
                    RoleID = 5, // Supplier RoleID
                    PasswordHash = passwordHasher.HashPassword(null, supplierDto.Password)
                },
                SupplierName = supplierDto.SupplierName,
                SupplierIdNumber = supplierDto.SupplierIdNumber,
                TenantID = tenantId // Automatski dodijeljen TenantID 'supplier'
            };

            await supplierRepository.CreateSupplierAsync(supplier);

            return CreatedAtAction(nameof(GetSupplierById), new { id = supplier.SupplierID }, supplier);
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateSupplier(int id, [FromBody] EditSupplierDto supplierDto, [FromQuery] string tenantId)
        {
            if (string.IsNullOrWhiteSpace(tenantId))
            {
                return BadRequest("TenantID is required.");
            }

            var existingSupplier = await supplierRepository.GetSupplierByIdAsync(id, tenantId);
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
        public async Task<IActionResult> DeleteSupplier(int id, [FromQuery] string tenantId)
        {
            if (string.IsNullOrWhiteSpace(tenantId))
            {
                return BadRequest("TenantID is required.");
            }

            var supplier = await supplierRepository.GetSupplierByIdAsync(id, tenantId);
            if (supplier == null)
            {
                return NotFound();
            }

            await supplierRepository.DeleteSupplierAsync(id, tenantId);
            return NoContent();
        }
    }
}
