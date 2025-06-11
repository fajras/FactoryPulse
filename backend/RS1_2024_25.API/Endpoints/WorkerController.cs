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
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Endpoints
{
    [Route("[controller]")]
    [ApiController]
    public class WorkerController : ControllerBase
    {
        private readonly ApplicationDbContext dbContext;
        private readonly IWorkerRepository workerRepository;
        private readonly UserManager<IdentityUser> userManager;
        private readonly IPasswordHasher<User> passwordHasher;

        public WorkerController(ApplicationDbContext dbContext, IWorkerRepository workerRepository, UserManager<IdentityUser> userManager, IPasswordHasher<User> passwordHasher)
        {
            this.dbContext = dbContext;
            this.workerRepository = workerRepository;
            this.userManager = userManager;
            this.passwordHasher = passwordHasher;
        }


        [HttpGet]
        [Authorize(Roles = "Admin,Worker")]
        public async Task<ActionResult<IEnumerable<WorkerDto>>> GetAllWorkers([FromQuery] MyPagedRequest request, CancellationToken cancellationToken = default)
        {
            var query = workerRepository.GetAllWorkersAsync()
               .Select(worker => new GetAllWorkersDto
               {
                   WorkerID = worker.WorkerID,
                   UserID = worker.UserID,
                   FirstName = worker.User.FirstName,
                   LastName = worker.User.LastName,
                   Email = worker.User.Email,
                   PhoneNumber = worker.User.PhoneNumber,
                   Position = worker.Position
               });

            var result = await MyPagedList<GetAllWorkersDto>.CreateAsync(query, request, cancellationToken);
            return Ok(result);
        }


        [HttpGet("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<Worker>> GetWorkerById(int id)
        {
            var worker = await dbContext.Workers
        .Include(w => w.User) 
        .FirstOrDefaultAsync(w => w.WorkerID == id);

            if (worker == null)
            {
                return NotFound();
            }

            var workerDto = new WorkerDto
            {
                WorkerID = worker.WorkerID,
                UserID = worker.UserID,
                FirstName = worker.User?.FirstName,
                LastName = worker.User?.LastName,
                Email = worker.User?.Email,
                PhoneNumber = worker.User?.PhoneNumber,
                Status = worker.User?.Status ?? false,
                LocationID = worker.User?.LocationID ?? 0,
                Position = worker.Position
            };

            return Ok(workerDto);
        }

    
        [HttpPost]

        public async Task<ActionResult<Worker>> CreateWorker([FromBody] CreateWorkerDto workerDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var existingUser = await userManager.FindByEmailAsync(workerDto.Email.Trim());
            if (existingUser != null)
            {
                return BadRequest(new { message = "Email already exists." });
            }

            var baseUsername = $"{workerDto.FirstName}.{workerDto.LastName}".ToLower().Replace(" ", "");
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
                Email = workerDto.Email?.Trim()
            };
            var identityResult = await userManager.CreateAsync(identityUser, workerDto.Password);

            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }

          
            identityResult = await userManager.AddToRoleAsync(identityUser, "Worker");
            if (!identityResult.Succeeded)
            {
                return BadRequest(identityResult.Errors);
            }

            var worker = new Worker
            {
                User = new User
                {
                    FirstName = workerDto.FirstName,
                    LastName = workerDto.LastName,
                    Email = workerDto.Email,
                    PasswordHash = passwordHasher.HashPassword(null, workerDto.Password),
                    RoleID = workerDto.RoleID,
                    PhoneNumber = workerDto.PhoneNumber,
                    Status = workerDto.Status,
                    LocationID = workerDto.LocationID,
                    IdentityUserId = identityUser.Id

                },
                Position = workerDto.Position,
                
            };

            await workerRepository.CreateWorkerAsync(worker);

            return CreatedAtAction(nameof(GetWorkerById), new { id = worker.WorkerID }, worker);
        }

      
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]

        public async Task<IActionResult> UpdateWorker(int id, EditWorkerDto workerDto )
        {
            var existingWorker = await workerRepository.GetWorkerByIdAsync(id);

            if (existingWorker == null)
            {
                return NotFound();
            }

            existingWorker.Position = workerDto.Position;
            if (existingWorker.User != null)
            {
                existingWorker.User.FirstName = workerDto.FirstName;
                existingWorker.User.LastName = workerDto.LastName;
                existingWorker.User.Email = workerDto.Email;
                existingWorker.User.PhoneNumber = workerDto.PhoneNumber;

            }

            await workerRepository.UpdateWorkerAsync(existingWorker);
            return Ok(workerDto);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]

        public async Task<IActionResult> DeleteWorker(int id)
        {

            var worker = await dbContext.Workers
        .Include(w => w.User)
        .FirstOrDefaultAsync(w => w.WorkerID == id);

            if (worker == null)
            {
                return NotFound();
            }

            await workerRepository.DeleteWorkerAsync(id);
            return NoContent();

        }
    }
}
