namespace RS1_2024_25.API.Data.Models.DTO
{
    public class CreatePurchaseOrderDto
    {
        public int SupplierID { get; set; }
        public DateTime OrderDate { get; set; }
        public DateTime ExpectedDeliveryDate { get; set; }
        public string Status { get; set; }

        public List<PurchaseOrderDetailDto> OrderDetails { get; set; }
    }

    public class PurchaseOrderDetailDto
    {
        public string MaterialName { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
    }


    public class PurchaseOrderGetDto
    {
        public int PurchaseOrderID { get; set; }
        public int SupplierID { get; set; }
        public string SupplierName { get; set; }
        public DateTime OrderDate { get; set; }
        public DateTime ExpectedDeliveryDate { get; set; }
        public string Status { get; set; }

        public List<PurchaseOrderDetailDto> OrderDetails { get; set; }
    }


}
