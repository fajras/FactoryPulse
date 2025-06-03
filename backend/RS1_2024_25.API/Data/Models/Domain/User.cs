using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class User
    {
        [Key]
        public int UserID { get; set; } 
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PasswordHash { get; set; }
        [ForeignKey(nameof(Role))]
        public int RoleID { get; set; } 
        public string PhoneNumber { get; set; }
        public bool Status { get; set; } 
        [ForeignKey(nameof(Location))]
        public int LocationID { get; set; }
        [JsonIgnore]
        public Supplier? Supplier { get; set; }
        [JsonIgnore]
        public Cooperator? Cooperator { get; set; }
        [JsonIgnore]
        public Customer? Customer { get; set; }

        public string IdentityUserId { get; set; }
    }
}
