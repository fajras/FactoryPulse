using System.ComponentModel.DataAnnotations;

namespace FIT_Api_Example.Data.Models
{
    public class Supplier
    {
        [Key]
        public int SupplierID { get; set; } // PK

        public string SupplierName { get; set; }
        public string SupplierIdNumber { get; set; }
        public string ContactPerson { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public bool Status { get; set; } // Boolean

    }
}
