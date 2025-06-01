
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using System.Collections;
using static FIT_Api_Example.Endpoints.LocationController;
using static RS1_2024_25.API.Data.Models.DTO.LocationDto;

namespace FIT_Api_Example.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class LocationController(ApplicationDbContext _db) : ControllerBase
    {
        [HttpGet]
        [Authorize(Roles = "Admin,Cooperator,Customer,Supplier")]
        public async Task<ActionResult<LocationResponse[]>> GetLocations(CancellationToken cancellationToken)
        {
            try
            {
                var locations = await _db.Locations
                                .Select(c => new LocationResponse
                                {
                                    LocationID = c.LocationID,
                                    Country = c.Country,
                                    City = c.City,
                                    PostalCode = c.PostalCode,
                                    StateOrProvince = c.StateOrProvince,
                                    Address = c.Address
                                })
                                .ToArrayAsync(cancellationToken);

                return Ok(locations);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "Admin,Cooperator,Customer,Supplier")]
        public async Task<ActionResult<LocationResponse>> GetLocation([FromRoute] int id, CancellationToken cancellationToken)
        {
            try
            {
                var location = await _db.Locations.FindAsync(id, cancellationToken) ?? throw new KeyNotFoundException("Location not found");

                var response = new LocationResponse()
                {
                    LocationID = location.LocationID,
                    Country = location.Country,
                    City = location.City,
                    PostalCode = location.PostalCode,
                    StateOrProvince = location.StateOrProvince,
                    Address = location.Address

                };

                return Ok(response);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpPost]
        public async Task<ActionResult<LocationResponse>> PostLocation([FromBody] LocationRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }

                var locationFind = await _db.Locations.Where(l => l.Country == request.Country &&
                l.City == request.City &&
                l.StateOrProvince == request.StateOrProvince &&
                l.PostalCode == request.PostalCode &&
                l.Address == request.Address).FirstOrDefaultAsync(cancellationToken);

                if (locationFind!=null)
                {
                    return Ok(new LocationResponse()
                    {
                        LocationID = locationFind.LocationID,
                        Country = locationFind.Country,
                        City = locationFind.City,
                        PostalCode = locationFind.PostalCode,
                        StateOrProvince = locationFind.StateOrProvince,
                        Address = locationFind.Address
                    });
                }

                var location = new Location()
                {
                    City = request.City,
                    PostalCode = request.PostalCode,
                    Address = request.Address,
                    Country = request.Country,
                    StateOrProvince = request.StateOrProvince
                };

                await _db.Locations.AddAsync(location);
                await _db.SaveChangesAsync(cancellationToken);

                var response = new LocationResponse()
                {
                    LocationID = location.LocationID,
                    Country = location.Country,
                    City = location.City,
                    PostalCode = location.PostalCode,
                    StateOrProvince = location.StateOrProvince,
                    Address = location.Address

                };

                return Ok(response);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Cooperator,Customer,Supplier")]
        public async Task<ActionResult<LocationResponse>> PutCity([FromRoute] int id, [FromBody] LocationRequest request, CancellationToken cancellationToken)
        {
            try
            {
                var location = await _db.Locations.FindAsync(id, cancellationToken) ?? throw new KeyNotFoundException("Location not found");

                location.City = request.City;
                location.PostalCode = request.PostalCode;
                location.StateOrProvince = request.StateOrProvince;
                location.Address = request.Address;
                location.Country = request.Country;

                var response = new LocationResponse()
                {
                    LocationID = location.LocationID,
                    Country = location.Country,
                    City = location.City,
                    PostalCode = location.PostalCode,
                    StateOrProvince = location.StateOrProvince,
                    Address = location.Address

                };
                _db.Locations.Update(location);
                await _db.SaveChangesAsync(cancellationToken);

                return Ok(response);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Cooperator,Customer,Supplier")]
        public async Task<ActionResult<string>> DeleteCity([FromRoute] int id, CancellationToken cancellationToken)
        {
            try
            {
                var location = await _db.Locations.FindAsync(id, cancellationToken) ?? throw new KeyNotFoundException("Location not found");

                _db.Locations.Remove(location);
                await _db.SaveChangesAsync(cancellationToken);
                return Ok();
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
}
