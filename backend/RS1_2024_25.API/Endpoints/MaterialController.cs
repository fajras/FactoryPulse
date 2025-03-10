using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Data.Models.Domain;
using System.Collections.Generic;
using System.Threading.Tasks;
using RS1_2024_25.API.Data.Models.DTO;
using static RS1_2024_25.API.Repositories.Interface.IMaterialRepository;
using RS1_2024_25.API.Repositories.Interface;
using Microsoft.AspNetCore.Authorization;
using RS1_2024_25.API.Helper;

namespace RS1_2024_25.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class MaterialController : ControllerBase
    {

        private readonly IMaterialRepository _repository;

        public MaterialController(IMaterialRepository repository)
        {
            _repository = repository;
        }

        [HttpGet]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<MaterialReadDTO>>> GetAll([FromQuery] MyPagedRequest request, CancellationToken cancellationToken = default)
        {
            var query = _repository.GetAllAsync()
               .Select(m => new MaterialReadDTO
               {
                   MaterialID = m.MaterialID,
                   MaterialName = m.MaterialName,
                   UnitOfMeasure = m.UnitOfMeasure,
                   QuantityAvailable = m.QuantityAvailable,
                   ReorderLevel = m.ReorderLevel,
                   Status = m.Status
               });

            var result = await MyPagedList<MaterialReadDTO>.CreateAsync(query, request, cancellationToken);
            return Ok(result);
        }


        [HttpGet("{id}")]
        [Authorize(Roles = "Admin")]

        public async Task<ActionResult<MaterialReadDTO>> GetById(int id)
        {
            var material = await _repository.GetByIdAsync(id);
            if (material == null) return NotFound();

            return Ok(new MaterialReadDTO
            {
                MaterialID = material.MaterialID,
                MaterialName = material.MaterialName,
                UnitOfMeasure = material.UnitOfMeasure,
                QuantityAvailable = material.QuantityAvailable,
                ReorderLevel = material.ReorderLevel,
                Status = material.Status
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]

        public async Task<ActionResult<MaterialReadDTO>> Add(MaterialCreateDTO dto)
        {
            var material = new Material
            {
                MaterialName = dto.MaterialName,
                UnitOfMeasure = dto.UnitOfMeasure,
                QuantityAvailable = dto.QuantityAvailable,
                ReorderLevel = dto.ReorderLevel,
                Status = dto.QuantityAvailable > 0
            };

            var createdMaterial = await _repository.AddAsync(material);

            return CreatedAtAction(nameof(GetById), new { id = createdMaterial.MaterialID }, new MaterialReadDTO
            {
                MaterialID = createdMaterial.MaterialID,
                MaterialName = createdMaterial.MaterialName,
                UnitOfMeasure = createdMaterial.UnitOfMeasure,
                QuantityAvailable = createdMaterial.QuantityAvailable,
                ReorderLevel = createdMaterial.ReorderLevel,
                Status = createdMaterial.Status
            });
        }

        [HttpPut("{id}/quantity")]
        [Authorize(Roles = "Admin")]

        public async Task<ActionResult<MaterialReadDTO>> UpdateQuantity(int id, MaterialUpdateDTO dto)
        {
            var updatedMaterial = await _repository.UpdateQuantityAsync(id, dto.QuantityAvailable);
            if (updatedMaterial == null) return NotFound();

            return Ok(new MaterialReadDTO
            {
                MaterialID = updatedMaterial.MaterialID,
                MaterialName = updatedMaterial.MaterialName,
                UnitOfMeasure = updatedMaterial.UnitOfMeasure,
                QuantityAvailable = updatedMaterial.QuantityAvailable,
                ReorderLevel = updatedMaterial.ReorderLevel,
                Status = updatedMaterial.Status
            });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]

        public async Task<IActionResult> Delete(int id)
        {
            var result = await _repository.DeleteAsync(id);
            if (!result) return NotFound();

            return NoContent();
        }
    }
}
