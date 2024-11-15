
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Repositories.Implementation;
using RS1_2024_25.API.Repositories.Interface;
using RS1_2024_25.API.Services;
using System.Collections.Generic;
using System.Threading.Tasks;


namespace RS1_2024_25.API.Endpoints
{
    [Route("api/[controller]")]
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

        // GET: api/Worker
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Worker>>> GetAllWorkers(string tenantId)
        {

            var workers = await dbContext.Workers
                .Where(w => w.TenantID == tenantId)
                 .Include(w => w.User)
                 .ToListAsync();

            var workerDtos = workers.Select(worker => new WorkerDto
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
            }).ToList();

            return Ok(workerDtos);
        }

        // GET: api/Worker/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Worker>> GetWorkerById(int id, string tenantId)
        {
            var worker = await dbContext.Workers
               .Where(w => w.TenantID == tenantId && w.WorkerID == id)
               .Include(w => w.User)
               .FirstOrDefaultAsync();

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

        // POST: api/Worker
        [HttpPost]
        public async Task<ActionResult<Worker>> CreateWorker([FromBody] CreateWorkerDto workerDto, string tenantId)
        {

            var user = new IdentityUser
            {
                UserName = $"{workerDto.FirstName}.{workerDto.LastName}",
                Email = workerDto.Email?.Trim()
            };
            var identityResult = await userManager.CreateAsync(user, workerDto.Password);

            if (!identityResult.Succeeded)
            {
                // Return errors if user creation fails
                return BadRequest(identityResult.Errors);
            }

            identityResult = await userManager.AddToRoleAsync(user, "Worker");
            if (!identityResult.Succeeded)
            {
                // Return errors if role assignment fails
                return BadRequest(identityResult.Errors);
            }

            

            var worker = new Worker
            {
                User = new User
                {
                    FirstName = workerDto.FirstName,
                    LastName = workerDto.LastName,
                    Email = workerDto.Email,
                    PasswordHash = passwordHasher.HashPassword(null,workerDto.Password),
                    RoleID = workerDto.RoleID,
                    PhoneNumber = workerDto.PhoneNumber,
                    Status = workerDto.Status,
                    LocationID = workerDto.LocationID
                },
            
                Position = workerDto.Position,
                TenantID = tenantId
            };

            await workerRepository.CreateWorkerAsync(worker);

            return CreatedAtAction(nameof(GetWorkerById), new { id = worker.WorkerID, tenantId = tenantId }, worker);
        }

        // PUT: api/Worker/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateWorker(int id, CreateWorkerDto workerDto, string tenantId)
        {
            var worker = await dbContext.Workers
                .Where(w => w.TenantID == tenantId && w.WorkerID == id)
                .Include(w => w.User)
                .FirstOrDefaultAsync();

            if (worker == null)
            {
                return NotFound();
            }

            worker.User.FirstName = workerDto.FirstName;
            worker.User.LastName = workerDto.LastName;
            worker.User.Email = workerDto.Email;
            worker.User.PhoneNumber = workerDto.PhoneNumber;
            worker.User.Status = workerDto.Status;
            worker.User.LocationID = workerDto.LocationID;
            worker.Position = workerDto.Position;

            await workerRepository.UpdateWorkerAsync(worker);
            return Ok(workerDto);
        }

        // DELETE: api/Worker/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteWorker(int id, string tenantId)
        {
            var worker = await dbContext.Workers
                .Where(w => w.TenantID == tenantId && w.WorkerID == id)
                .FirstOrDefaultAsync();

            if (worker == null)
            {
                return NotFound();
            }

            dbContext.Workers.Remove(worker);
            await dbContext.SaveChangesAsync();

            return NoContent();
        }
    }
}



