using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Repositories.Implementation;
using RS1_2024_25.API.Repositories.Interface;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using static RS1_2024_25.API.Data.Models.DTO.MachineDto;

[ApiController]
[Route("[controller]")]
public class MachinesController : ControllerBase
{
    private readonly IMachineRepository machineRepository;

    public MachinesController(IMachineRepository repository)
    {
        machineRepository = repository;
    }

    [HttpGet("facility/{facilityId}")]
    [Authorize(Roles = "Admin")]

    public async Task<ActionResult<IEnumerable<MachineDto>>> GetMachinesByFacility(int facilityId)
    {
        var machines = await machineRepository.GetAllByFacilityAsync(facilityId);
        var result = machines.Select(m => new GetMachineDto
        {
            MachineID=m.MachineID,
            MachineName = m.MachineName,
            MachineType = m.MachineType
        });

        return Ok(result);
    }


    [HttpGet("{id}")]
    [Authorize(Roles = "Admin")]

    public async Task<ActionResult<MachineDto>> GetById(int id)
    {
        var machine = await machineRepository.GetByIdAsync(id);
        if (machine == null) return NotFound();

        return Ok(new GetMachineDto
        {
            MachineID = machine.MachineID,
            MachineName = machine.MachineName,
            MachineType = machine.MachineType,
            Status = machine.Status,
            FacilityID = machine.FacilityID
        });
    }


    [HttpPost]
    [Authorize(Roles = "Admin")]

    public async Task<ActionResult<Machine>> Create(CreateMachineDto dto)
    {
        var machine = new Machine
        {
            MachineName = dto.MachineName,
            MachineType = dto.MachineType,
            FacilityID = dto.FacilityID,
            Status = true 
        };

        var created = await machineRepository.CreateAsync(machine);
        return CreatedAtAction(nameof(GetMachinesByFacility), new { facilityId = created.FacilityID }, created);
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]

    public async Task<ActionResult> Delete(int id)
    {
        var deleted = await machineRepository.DeleteAsync(id);
        if (!deleted) return NotFound();

        return NoContent();
    }

    [HttpGet("machine-count-by-facility")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<IEnumerable<FacilityMachineStatDto>>> GetMachineCountByFacility()
    {
        var result = await machineRepository.GetMachineCountPerFacilityAsync();
        return Ok(result);
    }

}
