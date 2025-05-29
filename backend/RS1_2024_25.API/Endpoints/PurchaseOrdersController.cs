using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Data.Models.Domain;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Repositories.Interface;
using RS1_2024_25.API.Data.Models.DTO;

[ApiController]
[Route("[controller]")]
public class PurchaseOrdersController : ControllerBase
{
    private readonly IPurchaseOrderRepository _repo;

    public PurchaseOrdersController(IPurchaseOrderRepository repo)
    {
        _repo = repo;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll() => Ok(await _repo.GetAllAsync());

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var result = await _repo.GetByIdAsync(id);
        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreatePurchaseOrderDto dto)
    {
        var result = await _repo.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = result.PurchaseOrderID }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] CreatePurchaseOrderDto dto)
    {
        var success = await _repo.UpdateAsync(id, dto);
        return success ? NoContent() : NotFound();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var success = await _repo.DeleteAsync(id);
        return success ? NoContent() : NotFound();
    }

    [HttpDelete("details/{detailId}")]
    public async Task<IActionResult> DeleteDetail(int detailId)
    {
        var success = await _repo.DeleteDetailAsync(detailId);
        return success ? NoContent() : NotFound();
    }
    [HttpPut("accept/{id}")]
    public async Task<IActionResult> Accept(int id)
    {
        var success = await _repo.AcceptOrderAsync(id);
        return success ? Ok() : NotFound();
    }

    [HttpPost("update-status/{id}")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] string newStatus)
    {
        var success = await _repo.UpdateStatusAsync(id, newStatus);
        if (!success)
            return BadRequest("Status update failed due to invalid transition or order not found.");

        return Ok();
    }



}


