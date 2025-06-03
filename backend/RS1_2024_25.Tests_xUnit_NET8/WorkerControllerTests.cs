
using Xunit;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Repositories.Implementation;
using RS1_2024_25.API.Endpoints;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;
using System;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;

namespace RS1_2024_25.Tests
{
    public class WorkerControllerTests
    {
        private ApplicationDbContext _context;
        private WorkerController _controller;

        public WorkerControllerTests()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;

            _context = new ApplicationDbContext(options);

            var userId = 1;

            var worker = new Worker
            {
                WorkerID = userId, // ← mora biti isti kao UserID
                User = new User
                {
                    UserID = userId,
                    FirstName = "Test",
                    LastName = "User",
                    Email = "test@example.com",
                    PhoneNumber = "123456",
                    Status = true,
                    LocationID = 1,
                    PasswordHash = "dummy"
                },
                UserID = userId,
                Position = "Engineer"
            };

            _context.Workers.Add(worker);
            _context.SaveChanges();

            var repo = new WorkerRepository(_context);
            var dummyUserManager = new DummyUserManager();
            var dummyHasher = new PasswordHasher<User>();

            _controller = new WorkerController(_context, repo, dummyUserManager, dummyHasher);
        }


        [Fact]
        public async Task GetWorkerById_ReturnsWorker()
        {
            var result = await _controller.GetWorkerById(1);
            Assert.IsType<OkObjectResult>(result.Result);
        }

        [Fact]
        public async Task DeleteWorker_RemovesWorker()
        {
            var result = await _controller.DeleteWorker(1);
            Assert.IsType<NoContentResult>(result);

            var deleted = await _context.Workers.FindAsync(1);
            Assert.Null(deleted);
        }
        [Fact]
        public async Task DeleteWorker_NonExistingId_ReturnsNotFound()
        {
            var result = await _controller.DeleteWorker(999);

            Assert.IsType<NotFoundResult>(result);
        }
      
        [Fact]
        public async Task UpdateWorker_ExistingId_UpdatesData()
        {
            var dto = new EditWorkerDto
            {
                FirstName = "Updated",
                LastName = "User",
                Email = "updated@example.com",
                PhoneNumber = "000-0000",
                Position = "Manager"
            };

            var result = await _controller.UpdateWorker(1, dto);

            Assert.IsType<OkObjectResult>(result);
            var updated = await _context.Workers.Include(w => w.User).FirstOrDefaultAsync(w => w.WorkerID == 1);
            Assert.Equal("Updated", updated.User.FirstName);
            Assert.Equal("Manager", updated.Position);
        }
        [Fact]
        public async Task GetAllWorkers_ReturnsWorkers()
        {
            var request = new MyPagedRequest { PageNumber = 1, PageSize = 10 };

            var result = await _controller.GetAllWorkers(request);
            var okResult = Assert.IsType<OkObjectResult>(result.Result);
            Assert.NotNull(okResult.Value);
        }


    }

    public class DummyUserManager : UserManager<IdentityUser>
    {
        public DummyUserManager() : base(
            new DummyUserStore(),
            null, null, null, null, null, null, null, null)
        {
        }
    }

   
}
