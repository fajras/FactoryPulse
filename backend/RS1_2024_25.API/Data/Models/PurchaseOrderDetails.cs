using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FIT_Api_Example.Data.Models
{
    public class PurchaseOrderDetails
    {
        public int OrderDetailID { get; set; } // PK

        [ForeignKey(nameof(Product))]
        public int ProductID { get; set; } // FK

        [ForeignKey(nameof(PurchaseOrder))]
        public int PurchaseOrderID { get; set; } // FK

        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }

    }
}
