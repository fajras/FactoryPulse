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
    public class CustomerController : ControllerBase
    {
        private readonly ICustomerRepository customerRepository;

        public CustomerController(ICustomerRepository customerRepository)
        {
            this.customerRepository = customerRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CustomerDto>>> GetAllCustomers()
        {
            var customers = await customerRepository.GetAllCustomersAsync();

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
        public async Task<ActionResult<CustomerDto>> GetCustomerById(int id)
        {
            var customer = await customerRepository.GetCustomerByIdAsync(id);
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
        public async Task<ActionResult> CreateCustomer([FromBody] CreateCustomerDto customerDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            Console.WriteLine("Received Customer Data:");
            Console.WriteLine($"FirstName: {customerDto.FirstName}, LastName: {customerDto.LastName}, Email: {customerDto.Email}");

            var customer = new Customer
            {
                User = new User
                {
                    FirstName = customerDto.FirstName,
                    LastName = customerDto.LastName,
                    Email = customerDto.Email,
                    PasswordHash = customerDto.Password,
                    RoleID = 4, // Pretpostavimo da je 4 ID za Customer
                    PhoneNumber = customerDto.PhoneNumber,
                    Status = true,
                    LocationID = customerDto.LocationID
                },
                CompanyName = customerDto.CompanyName,
                CustomerIdNumber = customerDto.CustomerIdNumber
            };

            await customerRepository.CreateCustomerAsync(customer);

            return CreatedAtAction(nameof(GetCustomerById), new { id = customer.CustomerID }, customer);
        }



        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateCustomer(int id, EditCustomerDto customerDto)
        {
            var existingCustomer = await customerRepository.GetCustomerByIdAsync(id);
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
        public async Task<IActionResult> DeleteCustomer(int id)
        {
            await customerRepository.DeleteCustomerAsync(id);
            return NoContent();
        }
    }
}
