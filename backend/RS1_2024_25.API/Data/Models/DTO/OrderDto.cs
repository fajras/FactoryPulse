using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.Enums;
using RS1_2024_25.API.Helper;
using System.ComponentModel.DataAnnotations;
using static RS1_2024_25.API.Data.Models.DTO.OrderDetailsDto;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class OrderDto
    {
        public class OrderRequest
        {
            [Required]
            public Guid OrderID { get; set; }
            [Required]
            public int CustomerID { get; set; }
            [Required]
            public DateTime OrderDate { get; set; }
            public DateTime? DeliveryDate { get; set; }
            [Required]
            public OrderStatus Status { get; set; }
            [Required]
            public decimal TotalAmount { get; set; }
            public bool IsAssignedToCooperator { get; set; }
            public int? AssignedToCooperatorId { get; set; }
            [Required]
            public int LocationID { get; set; }
            [Required]
            public string UserID { get; set; }
        }
        public class OrderResponse
        {
            public Guid OrderID { get; set; }
            public int CustomerID { get; set; }
            public Customer? Customer { get; set; }
            public string CustomerName { get; set; }
            public DateTime OrderDate { get; set; }
            public DateTime? DeliveryDate { get; set; }
            public OrderStatus Status { get; set; }
            public decimal TotalAmount { get; set; }

            public bool IsAssignedToCooperator { get; set; }
            public int? AssignedToCooperatorId { get; set; }

            public int LocationID { get; set; }
            public Location? Location { get; set; }
            public List<OrderDetailsResponse> OrderDetails { get; set; } = new();
        }
    }
   
    public class OrderGetAllRequest : MyPagedRequest
    {
        public OrderFilter Filter { get; set; }
        public string FilterText { get; set; }
        public OrderStatus Status { get; set; }
    }
}
