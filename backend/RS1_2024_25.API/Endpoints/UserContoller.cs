using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Repositories.Interface;

namespace RS1_2024_25.API.Endpoints
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly IUserRepository userRepository;
        private readonly ICooperatorRepository cooperatorRepository;
        private readonly ISupplierRepository supplierRepository;
        private readonly ICustomerRepository customerRepository;
       private readonly PasswordHasher<User> passwordHasher = new PasswordHasher<User>();
        private readonly UserManager<IdentityUser> userManager;

        public UserController(IUserRepository userRepository, UserManager<IdentityUser> userManager)
        {
            this.userRepository = userRepository;
            this.userManager = userManager;
        }

        [HttpGet]
        [Authorize(Roles = "Admin,Cooperator")]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await userRepository.GetAllUsersAsync();
            var userDtos = users.Select(UserDto.ToDTO).ToList();
            return Ok(userDtos);
        }


        [HttpGet("{id}")]
        public async Task<IActionResult> GetUserById(int id)
        {
            var user = await userRepository.GetUserByIdAsync(id);
            if (user == null)
                return NotFound();

            var userDto = UserDto.ToDTO(user);
            return Ok(userDto);
        }

        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<IActionResult> CreateUser([FromBody] CreateUserDto userCreateDto)
        {
            if (string.IsNullOrWhiteSpace(userCreateDto.FirstName) ||
                string.IsNullOrWhiteSpace(userCreateDto.LastName) ||
                string.IsNullOrWhiteSpace(userCreateDto.Email) ||
                string.IsNullOrWhiteSpace(userCreateDto.PhoneNumber) ||
                userCreateDto.RoleID <= 0 ||
                userCreateDto.LocationID <= 0 ||
                string.IsNullOrWhiteSpace(userCreateDto.Password))
            {
                return BadRequest("All required fields must be provided.");
            }

            var existingUser = await userManager.FindByEmailAsync(userCreateDto.Email.Trim());
            if (existingUser != null)
            {
                return BadRequest(new { message = "Email already exists." });

            }

            var baseUsername = $"{userCreateDto.FirstName}.{userCreateDto.LastName}".ToLower().Replace(" ", "");
            string uniqueUsername = baseUsername;
            int counter = 1;

            while (await userManager.FindByNameAsync(uniqueUsername) != null)
            {
                uniqueUsername = $"{baseUsername}{counter}";
                counter++;
            }

            var user = new User
            {
                FirstName = userCreateDto.FirstName,
                LastName = userCreateDto.LastName,
                Email = userCreateDto.Email,
                RoleID = userCreateDto.RoleID,
                PhoneNumber = userCreateDto.PhoneNumber,
                Status = userCreateDto.Status,
                LocationID = userCreateDto.LocationID,
                PasswordHash = passwordHasher.HashPassword(null, userCreateDto.Password) 
            };

            var identitiyUser = new IdentityUser
            {
                UserName = $"{userCreateDto.FirstName}.{userCreateDto.LastName}",
                Email = userCreateDto.Email?.Trim()
            };
            //create user 
            var identityResult = await userManager.CreateAsync(identitiyUser, userCreateDto.Password);
            if (identityResult.Succeeded)
            {
                identityResult = await userManager.AddToRoleAsync(identitiyUser, "Worker");
            }
            var createdUser = await userRepository.CreateUserAsync(user);

            if (userCreateDto is CreateCooperatorDto cooperatorDto && userCreateDto.RoleID == 3) // Cooperator
            {
                var cooperator = new Cooperator
                {
                    UserID = createdUser.UserID,
                    CooperatorName = cooperatorDto.CooperatorName,
                    CooperatorIdNumber = cooperatorDto.CooperatorIdNumber
                };
                await cooperatorRepository.CreateCooperatorAsync(cooperator);
            }

            else if (userCreateDto is CreateCustomerDto customerDto && userCreateDto.RoleID == 4) // Customer
            {
                var customer = new Customer
                {
                    UserID = createdUser.UserID,
                    CompanyName = customerDto.CompanyName,
                    CustomerIdNumber = customerDto.CustomerIdNumber,
                };
                await customerRepository.CreateCustomerAsync(customer);
            }

            else if (userCreateDto is CreateSupplierDto supplierDto && userCreateDto.RoleID == 5) // Supplier
            {
                var supplier = new Supplier
                {
                    UserID = createdUser.UserID,
                    SupplierName = supplierDto.SupplierName,
                    SupplierIdNumber = supplierDto.SupplierIdNumber,
                };
                await supplierRepository.CreateSupplierAsync(supplier);
            }


            var userResponseDto = UserDto.ToDTO(createdUser);
            return CreatedAtAction(nameof(GetUserById), new { id = userResponseDto.UserID }, userResponseDto);
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUser(int id, [FromBody] UserDto userDto)
        {
            var existingUser = await userRepository.GetUserByIdAsync(id);
            if (existingUser == null)
            {
                return NotFound();
            }

            existingUser.FirstName = userDto.FirstName;
            existingUser.LastName = userDto.LastName;
            existingUser.Email = userDto.Email;
            existingUser.RoleID = userDto.RoleID;
            existingUser.PhoneNumber = userDto.PhoneNumber;
            existingUser.Status = userDto.Status;
            existingUser.LocationID = userDto.LocationID;


            await userRepository.UpdateUserAsync(existingUser);
            return Ok(userDto);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            await userRepository.DeleteUserAsync(id);
            return Ok();
        }
    }
}
