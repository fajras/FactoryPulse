using RS1_2024_25.API.Data.Models.Domain;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class UpdateOrderDto
    {
        public DateTime? OrderDate { get; set; }
        public DateTime? DeliveryDate { get; set; }
        public decimal? TotalAmount { get; set; }
    }
}

public class AdminUpdateOrderDto
{
    public OrderStatus Status { get; set; }
    public bool IsAssignedToCooperator { get; set; }
    public int? AssignedToCooperatorId { get; set; }
}
