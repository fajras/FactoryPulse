using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Customer:IMustHaveTenant
    {
        [Key]
        public int CustomerID { get; set; } 
        [ForeignKey(nameof(User))]
        public int UserID { get; set; }
        public string? CompanyName { get; set; }
        public string CustomerIdNumber { get; set; }


        public User User { get; set; }
        public string TenantID { get; set; }

    }
}
