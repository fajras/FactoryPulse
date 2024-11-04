namespace FIT_Api_Example.Data.Models
{
    public class Order
    {
        public int OrderID { get; set; } // PK
        public int CustomerID { get; set; } // FK
        public DateTime OrderDate { get; set; }
        public DateTime? DeliveryDate { get; set; } // Nullable if delivery date can be undefined initially
        public string Status { get; set; } // Enum (u toku, završeno, odbijeno)
        public decimal TotalAmount { get; set; }

    }
}
