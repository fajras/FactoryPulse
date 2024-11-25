namespace RS1_2024_25.API.Data.Models.DTO
{
    public class CreateOrderDto
    {
        public DateTime OrderDate { get; set; }
        public DateTime? DeliveryDate { get; set; }
        public decimal TotalAmount { get; set; }
    }

}
