using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using System.Threading;
using System.Threading.Tasks;
using Xunit;
using System.Collections.Generic;
using System.Linq;
using static RS1_2024_25.API.Data.Models.DTO.LocationDto;
using FIT_Api_Example.Endpoints;

namespace RS1_2024_25.Tests
{
    public class LocationControllerTests
    {
        private readonly ApplicationDbContext _dbContext;
        private readonly LocationController _controller;

        public LocationControllerTests()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(databaseName: "LocationTestDb_" + System.Guid.NewGuid())
                .Options;

            _dbContext = new ApplicationDbContext(options);
            _controller = new LocationController(_dbContext);
        }

        [Fact]
        public async Task PostLocation_NewLocation_ReturnsCreated()
        {
            // Arrange
            var request = new LocationRequest
            {
                Country = "USA",
                City = "New York",
                PostalCode = "10001",
                Address = "123 Main St",
                StateOrProvince = "NY"
            };

            // Act
            var result = await _controller.PostLocation(request, CancellationToken.None);

            // Assert
            var okResult = Assert.IsType<OkObjectResult>(result.Result);
            var response = Assert.IsType<LocationResponse>(okResult.Value);
            Assert.Equal("New York", response.City);
            Assert.NotEqual(0, response.LocationID);
        }

        [Fact]
        public async Task PostLocation_ExistingLocation_ReturnsSameLocation()
        {
            // Arrange
            var existing = new Location
            {
                Country = "Germany",
                City = "Berlin",
                PostalCode = "10115",
                Address = "Street 1",
                StateOrProvince = "BE"
            };
            _dbContext.Locations.Add(existing);
            await _dbContext.SaveChangesAsync();

            var request = new LocationRequest
            {
                Country = "Germany",
                City = "Berlin",
                PostalCode = "10115",
                Address = "Street 1",
                StateOrProvince = "BE"
            };

            // Act
            var result = await _controller.PostLocation(request, CancellationToken.None);

            // Assert
            var okResult = Assert.IsType<OkObjectResult>(result.Result);
            var response = Assert.IsType<LocationResponse>(okResult.Value);
            Assert.Equal(existing.LocationID, response.LocationID);
        }

        [Fact]
        public async Task GetLocations_ReturnsAllLocations()
        {
            // Arrange
            _dbContext.Locations.AddRange(
                new Location { Country = "USA", City = "Chicago", PostalCode = "60601", Address = "Address1", StateOrProvince = "IL" },
                new Location { Country = "Canada", City = "Toronto", PostalCode = "M5H", Address = "Address2", StateOrProvince = "ON" }
            );
            await _dbContext.SaveChangesAsync();

            // Act
            var result = await _controller.GetLocations(CancellationToken.None);

            // Assert
            var okResult = Assert.IsType<OkObjectResult>(result.Result);
            var response = Assert.IsType<LocationResponse[]>(okResult.Value);
            Assert.Equal(2, response.Length);
        }

        [Fact]
        public async Task GetLocation_ExistingId_ReturnsLocation()
        {
            // Arrange
            var location = new Location { Country = "UK", City = "London", PostalCode = "SW1", Address = "10 Downing St", StateOrProvince = "London" };
            _dbContext.Locations.Add(location);
            await _dbContext.SaveChangesAsync();

            // Act
            var result = await _controller.GetLocation(location.LocationID, CancellationToken.None);

            // Assert
            var okResult = Assert.IsType<OkObjectResult>(result.Result);
            var response = Assert.IsType<LocationResponse>(okResult.Value);
            Assert.Equal("London", response.City);
        }

        [Fact]
        public async Task PutCity_ValidUpdate_ReturnsUpdatedLocation()
        {
            // Arrange
            var location = new Location { Country = "Italy", City = "Rome", PostalCode = "00100", Address = "Old St", StateOrProvince = "RM" };
            _dbContext.Locations.Add(location);
            await _dbContext.SaveChangesAsync();

            var update = new LocationRequest
            {
                Country = "Italy",
                City = "Milan",
                PostalCode = "20100",
                Address = "New St",
                StateOrProvince = "MI"
            };

            // Act
            var result = await _controller.PutCity(location.LocationID, update, CancellationToken.None);

            // Assert
            var okResult = Assert.IsType<OkObjectResult>(result.Result);
            var response = Assert.IsType<LocationResponse>(okResult.Value);
            Assert.Equal("Milan", response.City);
            Assert.Equal("New St", response.Address);
        }

        [Fact]
        public async Task DeleteCity_ValidId_DeletesLocation()
        {
            // Arrange
            var location = new Location { Country = "France", City = "Paris", PostalCode = "75000", Address = "Rue A", StateOrProvince = "IDF" };
            _dbContext.Locations.Add(location);
            await _dbContext.SaveChangesAsync();

            // Act
            var result = await _controller.DeleteCity(location.LocationID, CancellationToken.None);

            // Assert
            Assert.IsType<OkResult>(result.Result);
            Assert.False(_dbContext.Locations.Any(l => l.LocationID == location.LocationID));
        }
    }
}
