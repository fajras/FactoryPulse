namespace FIT_Api_Example.Data.Models
{
    public class PurchaseOrder
    {
        public int PurchaseOrderID { get; set; } // PK
        public int SupplierID { get; set; } // FK
        public DateTime OrderDate { get; set; }
        public DateTime ExpectedDeliveryDate { get; set; }
        public string Status { get; set; } // Enum

    }
}
