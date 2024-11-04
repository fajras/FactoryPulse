namespace FIT_Api_Example.Data.Models
{
    public class PurchaseOrderDetails
    {
        public int OrderDetailID { get; set; } // PK
        public int ProductID { get; set; } // FK
        public int PurchaseOrderID { get; set; } // FK
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }

    }
}
