using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Order:IMustHaveTenant
    {
        [Key]
        public int OrderID { get; set; } // PK

        [ForeignKey(nameof(Customer))]
        public int CustomerID { get; set; } // FK

        public DateTime OrderDate { get; set; }
        public DateTime? DeliveryDate { get; set; }
        public OrderStatus Status { get; set; } = OrderStatus.PendingApproval; //Default value
        public decimal TotalAmount { get; set; }
        public bool IsAssignedToCooperator { get; set; }

        [ForeignKey(nameof(Cooperator))]//FK
        public int? AssignedToCooperatorId { get; set; }

        public string TenantID { get; set; }

    }

}
