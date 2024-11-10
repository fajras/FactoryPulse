using System.ComponentModel.DataAnnotations;

namespace FIT_Api_Example.Data.Models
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
