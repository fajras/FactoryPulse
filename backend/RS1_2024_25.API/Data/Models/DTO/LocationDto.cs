using System.ComponentModel.DataAnnotations;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class LocationDto
    {
        public class LocationRequest
        {
            public int LocationID { get; set; }
            [Required]
            public string Country { get; set; }
            [Required]
            public string City { get; set; }
            [Required]
            public string PostalCode { get; set; }
            public string StateOrProvince { get; set; }
            [Required]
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

    }
}
