using global::RS1_2024_25.API.Data;
using global::RS1_2024_25.API.Helper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.Enums;
using RS1_2024_25.API.Migrations;
using System.Security.Claims;
using System.Threading.Tasks;
using static RS1_2024_25.API.Data.Models.DTO.OrderDto;
using static RS1_2024_25.API.Data.Models.DTO.TaskDto;

namespace RS1_2024_25.API.Endpoints
{
    namespace RS1_2024_25.API.Endpoints
    {
        [Route("api/[controller]")]
        [ApiController]
        public class TasksController(ApplicationDbContext _db) : ControllerBase
        {

            [HttpGet]
            [Authorize(Roles = "Admin,Worker")]
            public async Task<ActionResult<MyPagedList<TaskResponse>>> GetTasks([FromQuery] TaskGetAllRequest request, CancellationToken cancellationToken)
            {
                try
                {
                    var taskQuery = _db.Tasks.Include(t => t.User).AsQueryable();

                    if(User.IsInRole("Worker"))
                    {
                        var userId = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier)?.Value;
                        if (userId != null)
                        {
                            var user = await _db.Users.Where(u => u.IdentityUserId == userId).FirstOrDefaultAsync(cancellationToken);
                            taskQuery = taskQuery.Where(t => t.AssignedTo == user.UserID);
                        }
                    }

                    // Apply filtering based on request parameters
                    if (request.Filter == TaskFilter.AssignedToName)
                    {
                        if (request.FilterText == "empty")
                            request.FilterText = "";
                        var filterText = request.FilterText.ToLower();
                        taskQuery = taskQuery.Where(t => t.User.FirstName.Contains(filterText) || t.User.LastName.Contains(filterText) ||
                        (t.User.FirstName + ' ' + t.User.LastName).Contains(filterText));
                    }
                    else if (request.Filter == TaskFilter.Status && request.Status != TaskStatusEnum.NoStatus)
                    {
                        taskQuery = taskQuery.Where(t => t.Status == request.Status);
                    }
                    else if (request.Filter == TaskFilter.TaskName)
                    {
                        if (request.FilterText == "empty")
                            request.FilterText = "";
                        var filterText = request.FilterText.ToLower();
                        taskQuery = taskQuery.Where(t => t.TaskName.Contains(filterText));
                    }

                    //Common projection
                    var tasks = taskQuery
                        .Select(t => new TaskResponse
                        {
                            TaskID = t.TaskID,
                            TaskName = t.TaskName,
                            AssignedTo = t.AssignedTo,
                            AssignedToName = $"{t.User.FirstName} {t.User.LastName}",
                            PartsNeeded = t.PartsNeeded,
                            PartsWasted = t.PartsWasted,
                            StartDate = t.StartDate,
                            EndDate = t.EndDate,
                            Status = t.Status,
                            Priority = t.Priority,
                            OrderID = t.OrderID
                        });

                    var result = await MyPagedList<TaskResponse>.CreateAsync(tasks, request, cancellationToken);
                    return Ok(result);
                }
                catch (OperationCanceledException)
                {
                    return StatusCode(499, "Request was cancelled by the client");
                }
                catch (Exception ex)
                {
                    return BadRequest(ex.Message);
                }
            }

            [HttpPost]
            [Authorize(Roles = "Admin")]
            public async Task<ActionResult<bool>> CreateTask([FromBody] TaskRequest request, CancellationToken cancellationToken)
            {
                try
                {
                    if (!ModelState.IsValid)
                    {
                        return BadRequest("Request is invalid, field validation failed!");
                    }

                    var task = new Tasks()
                    {
                        TaskName = request.TaskName,
                        AssignedTo = request.AssignedTo,
                        PartsNeeded = request.PartsNeeded,
                        PartsWasted = request.PartsWasted,
                        StartDate = request.StartDate,
                        EndDate = request.EndDate,
                        Status = request.Status,
                        Priority = request.Priority,
                        OrderID = request.OrderID
                    };

                    await _db.Tasks.AddAsync(task, cancellationToken);
                    await _db.SaveChangesAsync(cancellationToken);
                    return Ok(true);
                }
                catch (OperationCanceledException)
                {
                    return StatusCode(499, "Request was cancelled by the client");
                }
                catch (Exception ex)
                {
                    return BadRequest(ex.Message);
                }
            }

            [HttpPut("{TaskID}")]
            [Authorize(Roles = "Admin,Worker")]
            public async Task<ActionResult<bool>> UpdateTask([FromRoute] int TaskID,[FromBody] TaskRequest request, CancellationToken cancellationToken)
            {
                try
                {
                    if (!ModelState.IsValid)
                    {
                        return BadRequest("Request is invalid, field validation failed!");
                    }

                    var task = await _db.Tasks.FindAsync(TaskID, cancellationToken);
                    if (task == null)
                        return NotFound();


                    task.TaskName = request.TaskName;
                    task.AssignedTo = request.AssignedTo;
                    task.PartsNeeded = request.PartsNeeded;
                    task.PartsWasted = request.PartsWasted;
                    task.StartDate = request.StartDate;
                    task.EndDate = request.EndDate;
                    task.Status = request.Status;
                    task.Priority = request.Priority;
                    task.OrderID = request.OrderID;
                    

                    _db.Tasks.Update(task);
                    await _db.SaveChangesAsync(cancellationToken);
                    return Ok(true);
                }
                catch (OperationCanceledException)
                {
                    return StatusCode(499, "Request was cancelled by the client");
                }
                catch (Exception ex)
                {
                    return BadRequest(ex.Message);
                }
            }

            [HttpDelete("{TaskID}")]
            [Authorize(Roles = "Admin")]
            public async Task<ActionResult<bool>> DeleteTask([FromRoute] int TaskID, CancellationToken cancellationToken)
            {
                try
                {
                    var task = await _db.Tasks.FindAsync(TaskID, cancellationToken);
                    if (task == null)
                        return NotFound();
                    _db.Tasks.Remove(task);
                    await _db.SaveChangesAsync(cancellationToken);
                    return Ok(true);
                }
                catch (OperationCanceledException)
                {
                    return StatusCode(499, "Request was cancelled by the client");
                }
                catch (Exception ex)
                {
                    return BadRequest(ex.Message);
                }
            }
        }
    }
}
