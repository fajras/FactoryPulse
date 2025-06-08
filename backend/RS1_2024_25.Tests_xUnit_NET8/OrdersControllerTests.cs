using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Endpoints;
using RS1_2024_25.API.Data.Models.Enums;
using System;
using System.Threading;
using System.Threading.Tasks;
using Xunit;
using static RS1_2024_25.API.Data.Models.DTO.OrderDto;
using Azure.Core;
using System.Linq;

namespace RS1_2024_25.Tests
{
    public class OrdersControllerTests
    {
        private readonly ApplicationDbContext _context;
        private readonly OrdersController _controller;

        public OrdersControllerTests()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(Guid.NewGuid().ToString())
                .Options;

            _context = new ApplicationDbContext(options);
            SeedDatabase();
            _controller = new OrdersController(_context);
        }

        private void SeedDatabase()
        {
            var user = new User
            {
                FirstName = "Test",
                LastName = "User",
                Email = "test@example.com",
                PhoneNumber = "123456",
                Status = true,
                LocationID = 1,
                PasswordHash = "dummy",
                IdentityUserId = Guid.NewGuid().ToString(),
            };

            _context.Users.Add(user);

            var location = new Location
            {
                Country = "Bosnia and Herzegovina",
                City = "Sarajevo",
                PostalCode = "71000",
                StateOrProvince = "Federation",
                Address = "Zmaja od Bosne bb"
            };

            _context.Locations.Add(location);
            _context.SaveChanges();
        }

        [Fact]
        public async Task CreateOrder_CreatesNewCustomer_WhenCustomerNotFound()
        {
            // Arrange
            var user = await _context.Users.FirstOrDefaultAsync();

            var customer = await _context.Customers.Where(c => c.UserID == user.UserID).FirstOrDefaultAsync();

            if (customer == null)
            {
                Customer? newCustomer = new Customer()
                {
                    UserID = user.UserID,
                    CompanyName = user.FirstName,
                    CustomerIdNumber = "NOT SET",
                };

                customer = newCustomer;
                await _context.Customers.AddAsync(newCustomer);
                await _context.SaveChangesAsync();
            }

                var request = new OrderRequest
            {
                OrderID = Guid.NewGuid(),
                OrderDate = DateTime.UtcNow,
                DeliveryDate = DateTime.UtcNow.AddDays(5),
                Status = OrderStatus.PendingApproval,
                TotalAmount = 1500,
                IsAssignedToCooperator = false,
                LocationID = 1,
                UserID = user.IdentityUserId,
                CustomerID = customer.CustomerID
                
                };

            // Act
            var result = await _controller.CreateOrder(request, CancellationToken.None);

            // Assert
            var okResult = Assert.IsType<OkObjectResult>(result.Result);
            var order = Assert.IsType<Order>(okResult.Value);
            Assert.Equal(1, order.CustomerID); // Should be the new customer
        }

        [Fact]
        public async Task CreateOrder_ReturnsNotFound_WhenUserNotExists()
        {
            // Arrange
            var request = new OrderRequest
            {
                OrderID = Guid.NewGuid(),
                OrderDate = DateTime.UtcNow,
                DeliveryDate = DateTime.UtcNow.AddDays(5),
                Status = OrderStatus.PendingApproval,
                TotalAmount = 1500,
                IsAssignedToCooperator = false,
                LocationID = 1,
                UserID = "nonexistent"
            };

            // Act
            var result = await _controller.CreateOrder(request, CancellationToken.None);

            // Assert
            var notFound = Assert.IsType<NotFoundObjectResult>(result.Result);
            Assert.Contains("User with ID", notFound.Value!.ToString());
        }
    }
}
