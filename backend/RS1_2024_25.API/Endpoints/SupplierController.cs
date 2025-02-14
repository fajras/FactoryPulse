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
    [Route("[controller]")]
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
        public async Task<ActionResult<IEnumerable<SupplierDto>>> GetAllSuppliers()
        {
            try
            {
                var suppliers = await supplierRepository.GetAllSuppliersAsync();

                if (suppliers == null || !suppliers.Any())
                {
                    return NotFound("No suppliers found.");
                }

                var supplierDtos = suppliers.Select(supplier => new GetAllSuppliersDto
                {
                    Id=supplier.UserID,
                    SupplierName = supplier.SupplierName,
                    SupplierIdNumber = supplier.SupplierIdNumber,
                    FirstName = supplier.User?.FirstName,
                    LastName = supplier.User?.LastName,
                    Email = supplier.User?.Email,
                    PhoneNumber = supplier.User?.PhoneNumber
                }).ToList();

                return Ok(supplierDtos);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error in GetAllSuppliers: {ex.Message}");
                return StatusCode(500, "An error occurred while fetching suppliers.");
            }
        }








        [HttpGet("{id}")]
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
                    FirstName = supplier.User?.FirstName ?? string.Empty, // Fallback to empty string if null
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
                // Log the error for debugging purposes
                Console.WriteLine($"Error in GetSupplierById: {ex.Message}");

                // Return an appropriate error response
                return StatusCode(500, new { message = "An error occurred while fetching the supplier details." });
            }
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateSupplier(int id, [FromBody] EditSupplierDto supplierDto)
        {
            try
            {
                var existingSupplier = await supplierRepository.GetSupplierByIdAsync(id);
                if (existingSupplier == null)
                {
                    return NotFound();
                }

                // Update supplier fields
                existingSupplier.SupplierName = supplierDto.SupplierName;
                existingSupplier.SupplierIdNumber = supplierDto.SupplierIdNumber;

                // Update associated user fields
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

            Console.WriteLine("Primljen zahtjev za kreiranje suppliera: ");

            Console.WriteLine($"Ime: {supplierDto.FirstName}, Prezime: {supplierDto.LastName}, Email: {supplierDto.Email}");


            string tenantId = "supplier";

            var user = new IdentityUser
            {
                UserName = $"{supplierDto.FirstName}.{supplierDto.LastName}",
                Email = supplierDto.Email?.Trim()
            };
            var identityResult = await userManager.CreateAsync(user, supplierDto.Password);

            if (!identityResult.Succeeded)
            {
                Console.WriteLine("Neuspešno kreiranje Identity User-a:");
                foreach (var error in identityResult.Errors)
                {
                    Console.WriteLine($"Error: {error.Description}");
                }

                return BadRequest(identityResult.Errors);
            }
            Console.WriteLine($"User {user.UserName} uspešno kreiran sa ID: {user.Id}");

            identityResult = await userManager.AddToRoleAsync(user, "Supplier");
            if (!identityResult.Succeeded)
            {
                Console.WriteLine("Neuspešno dodavanje uloge Supplier!");
                return BadRequest(identityResult.Errors);
            }
            Console.WriteLine($"User {user.UserName} uspešno dodeljena uloga Supplier.");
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
            };
            Console.WriteLine("Čuvanje Supplier-a u bazi...");
            await supplierRepository.CreateSupplierAsync(supplier);
            Console.WriteLine("Supplier uspešno sačuvan!");

            //return CreatedAtAction(nameof(GetSupplierById), new { id = supplier.SupplierID }, supplier);
            return Ok(new { message = "Supplier successfully created", supplier });

        }




        [HttpDelete("{id}")]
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
    }
}
