using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class OrderDetails
    {
        public int OrderDetailID { get; set; } // PK

        [ForeignKey(nameof(Product))]
        public int ProductID { get; set; } // FK

        [ForeignKey(nameof(Order))]
        public int OrderID { get; set; } // FK

        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }

    }
}
