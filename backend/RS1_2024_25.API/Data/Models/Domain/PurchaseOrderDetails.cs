using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class PurchaseOrderDetails
    {
        [Key]
        public int OrderDetailID { get; set; }
        public string MaterialName { get; set; }
        [ForeignKey(nameof(PurchaseOrder))]
        public int PurchaseOrderID { get; set; }
        public PurchaseOrder PurchaseOrder { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }

    }
}
