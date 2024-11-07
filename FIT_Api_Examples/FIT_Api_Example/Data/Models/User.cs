using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FIT_Api_Example.Data.Models
{
    public class User
    {
        [Key]
        public int UserID { get; set; } // PK

        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PasswordHash { get; set; }
        public string Role { get; set; } // Enum (admin, radnik, šef)
        public string PhoneNumber { get; set; }
        public bool Status { get; set; } // Boolean (aktivan/neaktivan)

        [ForeignKey(nameof(Location))]
        public int LocationID { get; set; } // FK

    }
}
