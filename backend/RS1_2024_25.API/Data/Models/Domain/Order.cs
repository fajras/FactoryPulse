using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Order
    {
        [Key]
        public int OrderID { get; set; } // PK

        [ForeignKey(nameof(Customer))]
        public int CustomerID { get; set; } // FK

        public DateTime OrderDate { get; set; }
        public DateTime? DeliveryDate { get; set; } // Nullable if delivery date can be undefined initially
        public string Status { get; set; } // Enum (u toku, završeno, odbijeno)
        public decimal TotalAmount { get; set; }
        public bool IsAssignedToCooperator { get; set; } // Označava je li narudžba proslijeđena kooperantu
        [ForeignKey(nameof(Cooperator))]
        public int? AssignedToCooperatorId { get; set; } // FK prema CooperatorID, nullable ako nije dodijeljen

    }
}
