using Azure.Core;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;
using RS1_2024_25.API.Repositories.Implementation;
using RS1_2024_25.API.Repositories.Interface;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory;

namespace RS1_2024_25.API.Endpoints
{
    [ApiController]
    [Route("[controller]")]
    public class CooperatorController : ControllerBase
    {
        private readonly ICooperatorRepository cooperatorRepository;
        private readonly UserManager<IdentityUser> userManager;
        private readonly PasswordHasher<Cooperator> passwordHasher = new PasswordHasher<Cooperator>();

        public CooperatorController(ICooperatorRepository cooperatorRepository, UserManager<IdentityUser> userManager)
        {
            this.cooperatorRepository = cooperatorRepository;
            this.userManager = userManager;
        }

        [HttpGet]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<CooperatorDto>>> GetAllCooperators([FromQuery] MyPagedRequest request, CancellationToken cancellationToken = default)
        {

            var query = cooperatorRepository.GetAllCooperatorsAsync()
               .Select(c => new GetAllCooperatorsDto
               {
                   Id = c.UserID,
                   CooperatorName = c.CooperatorName,
                   CooperatorIdNumber = c.CooperatorIdNumber,
                   FirstName = c.User.FirstName,
                   LastName = c.User.LastName,
                   Email = c.User.Email,
                   PhoneNumber = c.User.PhoneNumber
               });
            var result = await MyPagedList<GetAllCooperatorsDto>.CreateAsync(query, request, cancellationToken);
            return Ok(result);
        }

        [HttpPost]
        public async Task<ActionResult> CreateCooperator([FromBody] CreateCooperatorDto cooperatorDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            var existingUser = await userManager.FindByEmailAsync(cooperatorDto.Email.Trim());
            if (existingUser != null)
            {
                return BadRequest(new { message = "Email already exists." });
            }

            var baseUsername = $"{cooperatorDto.FirstName}.{cooperatorDto.LastName}".ToLower().Replace(" ", "");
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
                Email = cooperatorDto.Email?.Trim()
            };
            var identityResult = await userManager.CreateAsync(identityUser, cooperatorDto.Password);
            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }
            await userManager.AddToRoleAsync(identityUser, "Cooperator");
            var cooperator = new Cooperator
            {
                User = new User
                {
                    FirstName = cooperatorDto.FirstName,
                    LastName = cooperatorDto.LastName,
                    Email = cooperatorDto.Email,
                    PasswordHash = passwordHasher.HashPassword(null, cooperatorDto.Password),
                    RoleID = 3,
                    PhoneNumber = cooperatorDto.PhoneNumber,
                    Status = true,
                    LocationID = cooperatorDto.LocationID,
                    IdentityUserId = identityUser.Id

                },
                CooperatorName = cooperatorDto.CooperatorName,
                CooperatorIdNumber = cooperatorDto.CooperatorIdNumber,

            };

            await cooperatorRepository.CreateCooperatorAsync(cooperator);
            return CreatedAtAction(nameof(GetCooperatorById), new { id = cooperator.CooperatorID }, cooperator);
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<CooperatorDto>> GetCooperatorById(int id)
        {
            var cooperator = await cooperatorRepository.GetCooperatorByIdAsync(id);
            if (cooperator == null)
            {
                return NotFound();
            }
            var cooperatorDto = new CooperatorDto
            {
                CooperatorID = cooperator.CooperatorID,
                UserID = cooperator.UserID,
                CooperatorName = cooperator.CooperatorName,
                CooperatorIdNumber = cooperator.CooperatorIdNumber,
                FirstName = cooperator.User?.FirstName,
                LastName = cooperator.User?.LastName,
                Email = cooperator.User?.Email,
                PhoneNumber = cooperator.User?.PhoneNumber,
                Status = cooperator.User?.Status ?? false,
                LocationID = cooperator.User?.LocationID ?? 0
            };

            return Ok(cooperatorDto);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateCooperator(int id, EditCooperatorDto cooperatorDto)
        {
            var existingCooperator = await cooperatorRepository.GetCooperatorByIdAsync(id);
            if (existingCooperator == null)
            {
                return NotFound();
            }

            existingCooperator.CooperatorName = cooperatorDto.CooperatorName;
            existingCooperator.CooperatorIdNumber = cooperatorDto.CooperatorIdNumber;
            if (existingCooperator.User != null)
            { 
                existingCooperator.User.FirstName = cooperatorDto.FirstName;
                 existingCooperator.User.LastName = cooperatorDto.LastName;
                 existingCooperator.User.Email = cooperatorDto.Email;
                 existingCooperator.User.PhoneNumber = cooperatorDto.PhoneNumber;
            
            }
         

            await cooperatorRepository.UpdateCooperatorAsync(existingCooperator);
            return Ok(cooperatorDto);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteCooperator(int id)
        {
            var cooperator  = await cooperatorRepository.GetCooperatorByIdAsync(id);
            if (cooperator == null)
            {
                return NotFound();
            }
            await cooperatorRepository.DeleteCooperatorAsync(id);
            return NoContent();
        }
        [HttpGet("count")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<int>> GetCooperatorCount()
        {
            var count = await cooperatorRepository.GetCooperatorCountAsync();
            return Ok(count);
        }
    }
  

}
