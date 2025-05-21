using RS1_2024_25.API.Data.Models.Domain;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class OrderDetailsDto
    {
        public class OrderDetailsRequest
        {
            [Required]
            public string OrderDetailID { get; set; } // PK

            [Required]
            [MinLength(0)]
            public int ProductID { get; set; } // FK

            [Required]
            public Guid OrderID { get; set; } // FK
            [Required]
            public int Quantity { get; set; }
            [Required]
            [MinLength(0)]
            [MaxLength(999999)]
            public decimal UnitPrice { get; set; }
        }
        public class OrderDetailsResponse
        {
            public string OrderDetailID { get; set; } // PK
            public int ProductID { get; set; } // FK
            public Product? Product { get; set; }
            public Guid OrderID { get; set; } // FK
            public Order? Order { get; set; }
            public int Quantity { get; set; }
            public decimal UnitPrice { get; set; }
        }
    }
}