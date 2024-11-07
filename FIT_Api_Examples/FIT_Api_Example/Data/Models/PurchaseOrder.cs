using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FIT_Api_Example.Data.Models
{
    public class PurchaseOrder
    {
        [Key]
        public int PurchaseOrderID { get; set; } // PK

        [ForeignKey(nameof(Supplier))]
        public int SupplierID { get; set; } // FK

        public DateTime OrderDate { get; set; }
        public DateTime ExpectedDeliveryDate { get; set; }
        public string Status { get; set; } // Enum

    }
}
