using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;
using RS1_2024_25.API.Repositories.Implementation;
using RS1_2024_25.API.Repositories.Interface;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Endpoints
{
    [ApiController]
    [Route("[controller]")]
    public class SupplierController : ControllerBase
    {
        private readonly ISupplierRepository supplierRepository;
        private readonly UserManager<IdentityUser> userManager;
        private readonly IPasswordHasher<User> passwordHasher;
        private readonly IUserRepository userRepository;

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
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<SupplierDto>>> GetAllSuppliers([FromQuery] MyPagedRequest request, CancellationToken cancellationToken = default)
        {
            try
            {
                var query = supplierRepository.GetAllSuppliersAsync()
                   .Select(supplier => new GetAllSuppliersDto
                   {
                       Id = supplier.UserID,
                       SupplierName = supplier.SupplierName,
                       SupplierIdNumber = supplier.SupplierIdNumber,
                       FirstName = supplier.User.FirstName,
                       LastName = supplier.User.LastName,
                       Email = supplier.User.Email,
                       PhoneNumber = supplier.User.PhoneNumber
                   });

                var result = await MyPagedList<GetAllSuppliersDto>.CreateAsync(query, request, cancellationToken);
                return Ok(result);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error in GetAllSuppliers: {ex.Message}");
                return StatusCode(500, "An error occurred while fetching suppliers.");
            }
        }







        [HttpGet("{id}")]
        [Authorize(Roles = "Admin")]

        public async Task<ActionResult<SupplierDto>> GetSupplierById(int id)
        {
            try
            {
                // Fetch the supplier with the related User entity
                var supplier = await supplierRepository.GetSupplierByIdAsync(id);

                if (supplier == null)
                {
                    return NotFound(new { message = "Supplier not found." });
                }

                // Map the supplier data to a SupplierDto
                var supplierDto = new SupplierDto
                {
                    SupplierID = supplier.SupplierID,
                    UserID = supplier.UserID,
                    SupplierName = supplier.SupplierName,
                    SupplierIdNumber = supplier.SupplierIdNumber,
                    FirstName = supplier.User?.FirstName ?? string.Empty, 
                    LastName = supplier.User?.LastName ?? string.Empty,
                    Email = supplier.User?.Email ?? string.Empty,
                    PhoneNumber = supplier.User?.PhoneNumber ?? string.Empty,
                    Status = supplier.User?.Status ?? false,
                    LocationID = supplier.User?.LocationID ?? 0
                };

                return Ok(supplierDto);
            }
            catch (Exception ex)
            {
                
                Console.WriteLine($"Error in GetSupplierById: {ex.Message}");

              
                return StatusCode(500, new { message = "An error occurred while fetching the supplier details." });
            }
        }


        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]

        public async Task<IActionResult> UpdateSupplier(int id, [FromBody] EditSupplierDto supplierDto)
        {
            try
            {
                var existingSupplier = await supplierRepository.GetSupplierByIdAsync(id);
                if (existingSupplier == null)
                {
                    return NotFound();
                }

                
                existingSupplier.SupplierName = supplierDto.SupplierName;
                existingSupplier.SupplierIdNumber = supplierDto.SupplierIdNumber;

                if (existingSupplier.User != null)
                {
                    existingSupplier.User.FirstName = supplierDto.FirstName;
                    existingSupplier.User.LastName = supplierDto.LastName;
                    existingSupplier.User.Email = supplierDto.Email;
                    existingSupplier.User.PhoneNumber = supplierDto.PhoneNumber;
                }

                await supplierRepository.UpdateSupplierAsync(existingSupplier);
                return Ok(new { message = "Supplier updated successfully." });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error in UpdateSupplier: {ex.Message}");
                return StatusCode(500, "An error occurred while updating supplier details.");
            }
        }

        [HttpPost]

        public async Task<ActionResult> CreateSupplier([FromBody] CreateSupplierDto supplierDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            Console.WriteLine($"First name: {supplierDto.FirstName}, Last name: {supplierDto.LastName}, Email: {supplierDto.Email}");

            var existingUser = await userManager.FindByEmailAsync(supplierDto.Email.Trim());
            if (existingUser != null)
            {
                return BadRequest(new { message = "Email already exists." });
            }

            var baseUsername = $"{supplierDto.FirstName}.{supplierDto.LastName}".ToLower().Replace(" ", "");
            string uniqueUsername = baseUsername;
            int counter = 1;

            while (await userManager.FindByNameAsync(uniqueUsername) != null)
            {
                uniqueUsername = $"{baseUsername}{counter}";
                counter++;
            }

            var identityUser = new IdentityUser
            {
                UserName = uniqueUsername,
                Email = supplierDto.Email?.Trim()
            };
            var identityResult = await userManager.CreateAsync(identityUser, supplierDto.Password);

            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }

            identityResult = await userManager.AddToRoleAsync(identityUser, "Supplier");
            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }
            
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
                    PasswordHash = passwordHasher.HashPassword(null, supplierDto.Password),
                    IdentityUserId = identityUser.Id
                },
                SupplierName = supplierDto.SupplierName,
                SupplierIdNumber = supplierDto.SupplierIdNumber,
            };
           
            await supplierRepository.CreateSupplierAsync(supplier);
           

            return Ok(new { message = "Supplier successfully created", supplier });

        }




        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]

        public async Task<IActionResult> DeleteSupplier(int id)
        {
            

            var supplier = await supplierRepository.GetSupplierByIdAsync(id);
            if (supplier == null)
            {
                return NotFound();
            }

            await supplierRepository.DeleteSupplierAsync(id);
            return NoContent();
        }

        [HttpGet("count")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<int>> GetSupplierCount()
        {
            var count = await supplierRepository.GetSupplierCountAsync();
            return Ok(count);
        }
        [HttpGet("name")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<SupplierNameDto>>> GetSupplierNames()
        {
            try
            {
                var supplierNames = await supplierRepository.GetAllSuppliersAsync()
                    .Select(s => new SupplierNameDto
                    {
                        SupplierID = s.SupplierID,
                        SupplierName = s.SupplierName
                    })
                    .ToListAsync();

                return Ok(supplierNames);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error in GetSupplierNames: {ex.Message}");
                return StatusCode(500, "An error occurred while fetching supplier names.");
            }
        }

        [Authorize(Roles = "Supplier")]
        [HttpGet("me")]
        public async Task<IActionResult> GetMySupplierInfo()
        {
            var identityUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(identityUserId))
                return Unauthorized("User not authenticated.");

            var supplierDto = await supplierRepository.GetSupplierByIdentityUserIdAsync(identityUserId);
            if (supplierDto == null)
                return NotFound("Supplier not found.");

            return Ok(supplierDto);
        }





    }
}
