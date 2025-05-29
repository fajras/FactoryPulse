using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;
using RS1_2024_25.API.Repositories.Implementation;
using RS1_2024_25.API.Repositories.Interface;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Endpoints
{
    [ApiController]
    [Route("[controller]")]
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
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<CustomerDto>>> GetAllCustomers([FromQuery] MyPagedRequest request, CancellationToken cancellationToken = default)
        {
            var query = customerRepository.GetAllCustomersAsync()
               .Select(customer => new GetAllCustomersDto
               {
                   Id = customer.UserID,
                   CompanyName = customer.CompanyName,
                   CustomerIdNumber = customer.CustomerIdNumber,
                   FirstName = customer.User.FirstName,
                   LastName = customer.User.LastName,
                   Email = customer.User.Email,
                   PhoneNumber = customer.User.PhoneNumber
               });

            var result = await MyPagedList<GetAllCustomersDto>.CreateAsync(query, request, cancellationToken);
            return Ok(result);
        }


        [HttpGet("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<CustomerDto>> GetCustomerById(int id)
        {
            var customer = await customerRepository.GetCustomerByIdAsync(id );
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
        public async Task<ActionResult> CreateCustomer([FromBody] CreateCustomerDto customerDto )
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var existingUser = await userManager.FindByEmailAsync(customerDto.Email.Trim());
            if (existingUser != null)
            {
                return BadRequest(new { message = "Email already exists." });
            }

            var baseUsername = $"{customerDto.FirstName}.{customerDto.LastName}".ToLower().Replace(" ", "");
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
                Email = customerDto.Email?.Trim()
            };
            var identityResult = await userManager.CreateAsync(identityUser, customerDto.Password);
            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }
            identityResult = await userManager.AddToRoleAsync(identityUser, "Customer");
            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }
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
                    LocationID = customerDto.LocationID,
                    IdentityUserId = identityUser.Id

                },
                CompanyName = customerDto.CompanyName,
                CustomerIdNumber = customerDto.CustomerIdNumber,
            };

            await customerRepository.CreateCustomerAsync(customer);
            return CreatedAtAction(nameof(GetCustomerById), new { id = customer.CustomerID }, customer);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateCustomer(int id, EditCustomerDto customerDto )
        {
            var existingCustomer = await customerRepository.GetCustomerByIdAsync(id);
            if (existingCustomer == null)
            {
                return NotFound();
            }
            existingCustomer.CompanyName = customerDto.CompanyName;
            existingCustomer.CustomerIdNumber = customerDto.CustomerIdNumber;
            if (existingCustomer.User != null)
            {
                existingCustomer.User.FirstName = customerDto.FirstName;
            existingCustomer.User.LastName = customerDto.LastName;
            existingCustomer.User.Email = customerDto.Email;
            existingCustomer.User.PhoneNumber = customerDto.PhoneNumber;
            }
            await customerRepository.UpdateCustomerAsync(existingCustomer);
            return Ok(customerDto);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteCustomer(int id)
        {
            var customer = await customerRepository.GetCustomerByIdAsync(id);
            if (customer == null)
            {
                return NotFound();
            }
            await customerRepository.DeleteCustomerAsync(id);
            return NoContent();
        }
        [HttpGet("count")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<int>> GetCustomerCount()
        {
            var count = await customerRepository.GetCustomerCountAsync();
            return Ok(count);
        }
    }
}
