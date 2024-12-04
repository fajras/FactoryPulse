using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Supplier:IMustHaveTenant
    {
        [Key]
        public int SupplierID { get; set; } 
        [ForeignKey(nameof(User))]
        public int UserID { get; set; }

        public string SupplierName { get; set; }
        public string SupplierIdNumber { get; set; }


        public User User { get; set; }
        public string TenantID { get; set; }


    }
}
