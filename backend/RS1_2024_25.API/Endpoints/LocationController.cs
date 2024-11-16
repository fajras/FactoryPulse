
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using System.Collections;
using static FIT_Api_Example.Endpoints.LocationController;

namespace FIT_Api_Example.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class LocationController(ApplicationDbContext _db) : ControllerBase
    {
        public readonly ApplicationDbContext db = _db;

        public class LocationRequest
        {
            public string Country { get; set; }
            public string City { get; set; }
            public string PostalCode { get; set; }
            public string StateOrProvince { get; set; }
            public string Address { get; set; }
        }
        public class LocationResponse
        {
            public int LocationID { get; set; }

            public string Country { get; set; }
            public string City { get; set; }
            public string PostalCode { get; set; }
            public string StateOrProvince { get; set; }
            public string Address { get; set; }
        }

        [HttpGet]
        public ActionResult<LocationResponse[]> GetLocations()
        {
            var locations = _db.Locations
                            .Select(c => new LocationResponse
                            {
                                LocationID = c.LocationID,
                                Country = c.Country,
                                City = c.City,
                                PostalCode = c.PostalCode,
                                StateOrProvince = c.StateOrProvince,
                                Address = c.Address
                            })
                            .ToArray();

            return locations;
        }

        //// GET: api/City/5
        //[HttpGet("{id}")]
        //public ActionResult<CityResponse> GetCity(int id)
        //{
        //    var city = _db.Cities
        //                  .Include(c => c.Country)
        //                  .Where(c => c.ID == id)
        //                  .Select(c => new CityResponse
        //                  {
        //                      ID = c.ID,
        //                      Name = c.Name,
        //                      CountryName = c.Country != null ? c.Country.Name : "Unknown"
        //                  })
        //                  .First(); // Ako grad nije pronađen, generira se izuzetak

        //    return city;
        //}

        // POST: api/City
        [HttpPost]
        public ActionResult<LocationResponse> PostLocation(LocationRequest request)
        {
            var location = new Location
            {
                City = request.City,
                PostalCode = request.PostalCode,
                Address = request.Address,
                Country = request.Country,
                StateOrProvince = request.StateOrProvince
            };

            _db.Locations.Add(location);
            _db.SaveChanges();

            var response = new LocationResponse
            {
                LocationID=location.LocationID,
                Country = location.Country,
                City = location.City,
                PostalCode = location.PostalCode,
                StateOrProvince = location.StateOrProvince,
                Address = location.Address

            };

            return Ok(response);
        }

        //// PUT: api/City/5
        [HttpPut("{id}")]
        public ActionResult<string> PutCity(int id, LocationRequest request)
        {
            var location = _db.Locations.Find(id) ?? throw new KeyNotFoundException("Location not found");

            location.City = request.City;
            location.PostalCode = request.PostalCode;
            location.StateOrProvince = request.StateOrProvince;
            location.Address = request.Address;
            location.Country = request.Country;

            var response = new LocationResponse
            {
                LocationID = location.LocationID,
                Country = location.Country,
                City = location.City,
                PostalCode = location.PostalCode,
                StateOrProvince = location.StateOrProvince,
                Address = location.Address

            };

            _db.SaveChanges();

            return Ok(response);
        }

        // DELETE: api/City/5
        [HttpDelete("{id}")]
        public ActionResult<string> DeleteCity(int id)
        {
            var location = _db.Locations.Find(id) ?? throw new KeyNotFoundException("Location not found");

            var response = new LocationResponse
            {
                LocationID = location.LocationID,
                Country = location.Country,
                City = location.City,
                PostalCode = location.PostalCode,
                StateOrProvince = location.StateOrProvince,
                Address = location.Address

            };

            _db.Locations.Remove(location);
            _db.SaveChanges();



            return Ok(response);
        }

        ////}   [HttpGet]
        //public ActionResult<LocationResponse[]> GetLocations()
        //    {
        //        {
        //            var locations = _db.
        //                            //.Include(c => c.Country)
        //                            //.Select(c => new CityResponse
        //                            //{
        //                            //    ID = c.ID,
        //                            //    Name = c.Name,
        //                            //    CountryName = c.Country != null ? c.Country.Name : "Unknown"
        //                            //})
        //                            //.ToArray();

        //            return locations;
        //        }

        //// GET: api/City/5
        //[HttpGet("{id}")]
        //public ActionResult<CityResponse> GetCity(int id)
        //{
        //    var city = _db.Cities
        //                  .Include(c => c.Country)
        //                  .Where(c => c.ID == id)
        //                  .Select(c => new CityResponse
        //                  {
        //                      ID = c.ID,
        //                      Name = c.Name,
        //                      CountryName = c.Country != null ? c.Country.Name : "Unknown"
        //                  })
        //                  .First(); // Ako grad nije pronađen, generira se izuzetak

        //    return city;
        //}

        //// POST: api/City
        //[HttpPost]
        //public ActionResult<CityResponse> PostCity(CityRequest request)
        //{
        //    var city = new City
        //    {
        //        Name = request.Name,
        //        CountryId = request.CountryId
        //    };

        //    _db.Cities.Add(city);
        //    _db.SaveChanges();

        //    var response = new CityResponse
        //    {
        //        ID = city.ID,
        //        Name = city.Name,
        //        CountryName = _db.Countries.Find(city.CountryId)?.Name ?? "Unknown"
        //    };

        //    return Ok(response);
        //}

        //// PUT: api/City/5
        //[HttpPut("{id}")]
        //public ActionResult<string> PutCity(int id, CityRequest request)
        //{
        //    var city = _db.Cities.Find(id) ?? throw new KeyNotFoundException("City not found");

        //    city.Name = request.Name;
        //    city.CountryId = request.CountryId;

        //    _db.SaveChanges();

        //    return Ok("City updated successfully");
        //}

        //    // DELETE: api/City/5
        //    [HttpDelete("{id}")]
        //    public ActionResult<string> DeleteCity(int id)
        //    {
        //        var city = _db.Cities.Find(id) ?? throw new KeyNotFoundException("City not found");

        //        _db.Cities.Remove(city);
        //        _db.SaveChanges();

        //        return Ok("City deleted successfully");
        //    }
        //}
    }



}
