using RS1_2024_25.API.Data.Models.Enums;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using static RS1_2024_25.API.Data.Models.DTO.OrderDetailsDto;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Order
    {
        [Key]
        public Guid OrderID { get; set; } // PK

        [ForeignKey(nameof(Customer))]
        public int CustomerID { get; set; } // FK
        public Customer? Customer { get; set; }

        public DateTime OrderDate { get; set; }
        public DateTime? DeliveryDate { get; set; }
        public OrderStatus Status { get; set; } = OrderStatus.PendingApproval; //Default value
        public decimal TotalAmount { get; set; }
        public bool IsAssignedToCooperator { get; set; }

        [ForeignKey(nameof(Cooperator))]//FK
        public int? AssignedToCooperatorId { get; set; }
        [ForeignKey(nameof(Location))]
        public int LocationID { get; set; } // FK
        public Location? Location { get; set; }

        public List<OrderDetails> OrderDetails { get; set; } = new List<OrderDetails>();
    }

}
