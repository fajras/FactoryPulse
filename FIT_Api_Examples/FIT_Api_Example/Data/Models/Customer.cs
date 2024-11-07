using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FIT_Api_Example.Data.Models
{
    public class Customer
    {
        [Key]
        public int CustomerID { get; set; } // PK
        public string CompanyName { get; set; }
        public string ContactPerson { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }

        [ForeignKey(nameof(Location))]
        public int LocationID { get; set; } // FK

        public DateTime CreatedAt { get; set; }
        public bool Status { get; set; } 

    }
}
