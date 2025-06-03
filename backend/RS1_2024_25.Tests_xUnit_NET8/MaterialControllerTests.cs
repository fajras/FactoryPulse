using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Controllers;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Data.Repositories;
using RS1_2024_25.API.Helper;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Xunit;

namespace RS1_2024_25.Tests
{
    public class MaterialControllerTests
    {
        private readonly ApplicationDbContext _context;
        private readonly MaterialController _controller;

        public MaterialControllerTests()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(databaseName: System.Guid.NewGuid().ToString())
                .Options;

            _context = new ApplicationDbContext(options);

            SeedDatabase();

            var repository = new MaterialRepository(_context);
            _controller = new MaterialController(repository);
        }

        private void SeedDatabase()
        {
            _context.Materials.AddRange(
                new Material { MaterialID = 1, MaterialName = "Steel", UnitOfMeasure = "kg", QuantityAvailable = 100, ReorderLevel = 20, Status = true },
                new Material { MaterialID = 2, MaterialName = "Aluminum", UnitOfMeasure = "kg", QuantityAvailable = 50, ReorderLevel = 10, Status = true },
                new Material { MaterialID = 3, MaterialName = "Plastic", UnitOfMeasure = "kg", QuantityAvailable = 200, ReorderLevel = 50, Status = true },
                new Material { MaterialID = 4, MaterialName = "Copper", UnitOfMeasure = "kg", QuantityAvailable = 3, ReorderLevel = 10, Status = true }
            );

            _context.SaveChanges();
        }

        [Fact]
        public async Task GetById_ExistingId_ReturnsMaterial()
        {
            var result = await _controller.GetById(1);
            var okResult = Assert.IsType<OkObjectResult>(result.Result);
            var dto = Assert.IsType<MaterialReadDTO>(okResult.Value);
            Assert.Equal("Steel", dto.MaterialName);
        }

        [Fact]
        public async Task GetById_NonExistingId_ReturnsNotFound()
        {
            var result = await _controller.GetById(999);
            Assert.IsType<NotFoundResult>(result.Result);
        }

        [Fact]
        public async Task Add_ValidMaterial_ReturnsCreatedAtAction()
        {
            var dto = new MaterialCreateDTO
            {
                MaterialName = "Iron",
                UnitOfMeasure = "kg",
                QuantityAvailable = 25,
                ReorderLevel = 5
            };

            var result = await _controller.Add(dto);
            var createdAt = Assert.IsType<CreatedAtActionResult>(result.Result);
            var returnDto = Assert.IsType<MaterialReadDTO>(createdAt.Value);
            Assert.Equal("Iron", returnDto.MaterialName);
        }

        [Fact]
        public async Task UpdateQuantity_ExistingId_ReturnsUpdatedMaterial()
        {
            var dto = new MaterialUpdateDTO { QuantityAvailable = 300 };
            var result = await _controller.UpdateQuantity(3, dto);
            var ok = Assert.IsType<OkObjectResult>(result.Result);
            var material = Assert.IsType<MaterialReadDTO>(ok.Value);
            Assert.Equal(300, material.QuantityAvailable);
        }

        [Fact]
        public async Task UpdateQuantity_NonExistingId_ReturnsNotFound()
        {
            var dto = new MaterialUpdateDTO { QuantityAvailable = 10 };
            var result = await _controller.UpdateQuantity(999, dto);
            Assert.IsType<NotFoundResult>(result.Result);
        }

        [Fact]
        public async Task Delete_ExistingId_ReturnsNoContent()
        {
            var result = await _controller.Delete(1);
            Assert.IsType<NoContentResult>(result);
        }

        [Fact]
        public async Task Delete_NonExistingId_ReturnsNotFound()
        {
            var result = await _controller.Delete(999);
            Assert.IsType<NotFoundResult>(result);
        }

        [Fact]
        public async Task GetLowStockMaterials_ReturnsList()
        {
            var result = await _controller.GetLowStockMaterials();
            var ok = Assert.IsType<OkObjectResult>(result.Result);
            var materials = Assert.IsType<List<Material>>(ok.Value);
            Assert.Single(materials); // only Copper has QuantityAvailable < ReorderLevel
        }
    }
}
