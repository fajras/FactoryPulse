using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Repositories.Interface;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Endpoints
{
    [ApiController]
    [Route("api/[controller]")]
    public class CustomerController : ControllerBase
    {
        private readonly ICustomerRepository customerRepository;
        private readonly UserManager<IdentityUser> userManager;
        private readonly IPasswordHasher<User> passwordHasher;

        public CustomerController(
            ICustomerRepository customerRepository,
            UserManager<IdentityUser> userManager,
            IPasswordHasher<User> passwordHasher)
        {
            this.customerRepository = customerRepository;
            this.userManager = userManager;
            this.passwordHasher = passwordHasher;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CustomerDto>>> GetAllCustomers(string tenantId)
        {
            var customers = await customerRepository.GetAllCustomersAsync(tenantId);

            var customerDtos = customers.Select(customer => new CustomerDto
            {
                CustomerID = customer.CustomerID,
                UserID = customer.UserID,
                CompanyName = customer.CompanyName,
                CustomerIdNumber = customer.CustomerIdNumber,
                FirstName = customer.User?.FirstName,
                LastName = customer.User?.LastName,
                Email = customer.User?.Email,
                PhoneNumber = customer.User?.PhoneNumber,
                Status = customer.User?.Status ?? false,
                LocationID = customer.User?.LocationID ?? 0
            }).ToList();

            return Ok(customerDtos);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CustomerDto>> GetCustomerById(int id, string tenantId)
        {
            var customer = await customerRepository.GetCustomerByIdAsync(id, tenantId);
            if (customer == null)
            {
                return NotFound();
            }

            var customerDto = new CustomerDto
            {
                CustomerID = customer.CustomerID,
                UserID = customer.UserID,
                CompanyName = customer.CompanyName,
                CustomerIdNumber = customer.CustomerIdNumber,
                FirstName = customer.User?.FirstName,
                LastName = customer.User?.LastName,
                Email = customer.User?.Email,
                PhoneNumber = customer.User?.PhoneNumber,
                Status = customer.User?.Status ?? false,
                LocationID = customer.User?.LocationID ?? 0
            };

            return Ok(customerDto);
        }

        [HttpPost]
        public async Task<ActionResult> CreateCustomer([FromBody] CreateCustomerDto customerDto, string tenantId)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Kreiranje IdentityUser-a
            var user = new IdentityUser
            {
                UserName = $"{customerDto.FirstName}.{customerDto.LastName}",
                Email = customerDto.Email?.Trim()
            };

            var identityResult = await userManager.CreateAsync(user, customerDto.Password);
            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }

            // Dodavanje korisnika u ulogu "Customer"
            identityResult = await userManager.AddToRoleAsync(user, "Customer");
            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }

            // Kreiranje Customer entiteta
            var customer = new Customer
            {
                User = new User
                {
                    FirstName = customerDto.FirstName,
                    LastName = customerDto.LastName,
                    Email = customerDto.Email,
                    PasswordHash = passwordHasher.HashPassword(null, customerDto.Password),
                    RoleID = 4, // Customer RoleID
                    PhoneNumber = customerDto.PhoneNumber,
                    Status = true,
                    LocationID = customerDto.LocationID
                },
                CompanyName = customerDto.CompanyName,
                CustomerIdNumber = customerDto.CustomerIdNumber,
                TenantID = tenantId // Postavljanje TenantID
            };

            await customerRepository.CreateCustomerAsync(customer);

            return CreatedAtAction(nameof(GetCustomerById), new { id = customer.CustomerID, tenantId = tenantId }, customer);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateCustomer(int id, EditCustomerDto customerDto, string tenantId)
        {
            var existingCustomer = await customerRepository.GetCustomerByIdAsync(id, tenantId);
            if (existingCustomer == null)
            {
                return NotFound();
            }

            existingCustomer.CompanyName = customerDto.CompanyName;
            existingCustomer.CustomerIdNumber = customerDto.CustomerIdNumber;

            existingCustomer.User.FirstName = customerDto.FirstName;
            existingCustomer.User.LastName = customerDto.LastName;
            existingCustomer.User.Email = customerDto.Email;
            existingCustomer.User.PhoneNumber = customerDto.PhoneNumber;
            existingCustomer.User.Status = customerDto.Status;

            await customerRepository.UpdateCustomerAsync(existingCustomer);
            return Ok(customerDto);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCustomer(int id, string tenantId)
        {
            var success = await customerRepository.DeleteCustomerAsync(id, tenantId);
            if (!success)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}
