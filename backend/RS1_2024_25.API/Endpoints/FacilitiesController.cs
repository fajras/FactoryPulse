using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Data.Repositories;
using RS1_2024_25.API.Helper;
using RS1_2024_25.API.Repositories.Interface;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace RS1_2024_25.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class FacilitiesController : ControllerBase
    {
        private readonly IFacilityRepository _repository;

        public FacilitiesController(IFacilityRepository repository)
        {
            _repository = repository;
        }

        [HttpGet]
        [Authorize(Roles = "Admin,Customer")]
        public async Task<ActionResult<IEnumerable<FacilityDto>>> GetAll([FromQuery] MyPagedRequest request, CancellationToken cancellationToken = default)
        {
            var query = _repository.GetAllAsync()
               .Select(f => new GetFacilityDto
               {
                   FacilityID = f.FacilityID,
                   FacilityName = f.FacilityName,
                   NumberOfWorkers = f.NumberOfWorkers,
                   LocationID = f.LocationID,
                   NumberOfOperations = f.NumberOfOperations
               });

            var result = await MyPagedList<GetFacilityDto>.CreateAsync(query, request, cancellationToken);
            return Ok(result);
        }


        [HttpGet("{id}")]
        [Authorize(Roles = "Admin")]

        public async Task<ActionResult<FacilityDto>> GetById(int id)
        {
            var facility = await _repository.GetByIdAsync(id);
            if (facility == null) return NotFound();

            return Ok(new GetFacilityDto
            {
                FacilityID = facility.FacilityID,
                FacilityName = facility.FacilityName,
                NumberOfWorkers = facility.NumberOfWorkers,
                LocationID = facility.LocationID,
                NumberOfOperations = facility.NumberOfOperations,
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]

        public async Task<ActionResult<Facility>> Create(CreateFacilityDto dto)
        {
            var facility = new Facility
            {
                FacilityName = dto.FacilityName,
                NumberOfWorkers = dto.NumberOfWorkers,
                LocationID = dto.LocationID,
                NumberOfOperations = dto.NumberOfOperations
            };

            var created = await _repository.CreateAsync(facility);
            return CreatedAtAction(nameof(GetById), new { id = created.FacilityID }, created);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]

        public async Task<ActionResult<Facility>> Update(int id, EditFacilityDto dto)
        {
            var existing = await _repository.GetByIdAsync(id);
            if (existing == null) return NotFound();

            existing.FacilityName = dto.FacilityName;
            existing.NumberOfWorkers = dto.NumberOfWorkers;
            existing.NumberOfOperations = dto.NumberOfOperations;

            await _repository.UpdateAsync(existing);
            return Ok(existing);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]

        public async Task<ActionResult> Delete(int id)
        {
            var deleted = await _repository.DeleteAsync(id);
            if (!deleted) return NotFound();

            return Ok();
        }
    }
}
