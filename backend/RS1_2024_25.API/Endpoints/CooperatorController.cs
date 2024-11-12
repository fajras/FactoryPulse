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
    public class CooperatorController : ControllerBase
    {
        private readonly ICooperatorRepository cooperatorRepository;

        public CooperatorController(ICooperatorRepository cooperatorRepository)
        {
            this.cooperatorRepository = cooperatorRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CooperatorDto>>> GetAllCooperators()
        {
            var cooperators = await cooperatorRepository.GetAllCooperatorsAsync();
            var cooperatorDtos = cooperators.Select(c => new CooperatorDto
            {
                CooperatorID = c.CooperatorID,
                UserID = c.UserID,
                CooperatorName = c.CooperatorName,
                CooperatorIdNumber = c.CooperatorIdNumber,
                FirstName = c.User?.FirstName,
                LastName = c.User?.LastName,
                Email = c.User?.Email,
                PhoneNumber = c.User?.PhoneNumber,
                Status = c.User?.Status ?? false,
                LocationID = c.User?.LocationID ?? 0
            }).ToList();

            return Ok(cooperatorDtos);
        }

        [HttpGet("{id}")]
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


        [HttpPost]
        public async Task<ActionResult> CreateCooperator([FromBody] CreateCooperatorDto cooperatorDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var cooperator = new Cooperator
            {
                User = new User
                {
                    FirstName = cooperatorDto.FirstName,
                    LastName = cooperatorDto.LastName,
                    Email = cooperatorDto.Email,
                    PasswordHash = cooperatorDto.Password,
                    RoleID = cooperatorDto.RoleID,
                    PhoneNumber = cooperatorDto.PhoneNumber,
                    Status = cooperatorDto.Status,
                    LocationID = cooperatorDto.LocationID
                },
                CooperatorName = cooperatorDto.CompanyName,
                CooperatorIdNumber = cooperatorDto.CooperatorIdNumber
            };

            await cooperatorRepository.CreateCooperatorAsync(cooperator);

            return CreatedAtAction(nameof(GetCooperatorById), new { id = cooperator.CooperatorID }, cooperator);
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateCooperator(int id, EditCooperatorDto cooperatorDto)
        {
            var existingCooperator = await cooperatorRepository.GetCooperatorByIdAsync(id);
            if (existingCooperator == null)
            {
                return NotFound();
            }

            existingCooperator.CooperatorName = cooperatorDto.CooperatorName;
            existingCooperator.CooperatorIdNumber = cooperatorDto.CooperatorIdNumber;

            existingCooperator.User.FirstName = cooperatorDto.FirstName;
            existingCooperator.User.LastName = cooperatorDto.LastName;
            existingCooperator.User.Email = cooperatorDto.Email;
            existingCooperator.User.PhoneNumber = cooperatorDto.PhoneNumber;
            existingCooperator.User.Status = cooperatorDto.Status;

            await cooperatorRepository.UpdateCooperatorAsync(existingCooperator);
            return Ok(cooperatorDto);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCooperator(int id)
        {
            await cooperatorRepository.DeleteCooperatorAsync(id);
            return NoContent();
        }
    }
}
