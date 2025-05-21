using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class OrderDetails
    {
        public string OrderDetailID { get; set; } // PK

        [ForeignKey(nameof(Product))]
        public int ProductID { get; set; } // FK
        public Product? Product { get; set; }

        [ForeignKey(nameof(Order))]
        public Guid OrderID { get; set; } // FK
        public Order? Order { get; set; }

        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }

    }
}
