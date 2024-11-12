using System.ComponentModel.DataAnnotations;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Location
    {
        [Key]
        public int LocationID { get; set; }

        public string Country { get; set; }
        public string City { get; set; }
        public string PostalCode { get; set; }
        public string StateOrProvince { get; set; }
        public string Address { get; set; }

    }
}
