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
            [Range(1, int.MaxValue)]
            public int ProductID { get; set; } // FK

            [Required]
            public Guid OrderID { get; set; } // FK
            [Range(1, int.MaxValue)]
            public int Quantity { get; set; }
            public int LocationID { get; set; } // FK
        }
        public class OrderDetailsResponse
        {
            public int ProductID { get; set; } // FK
            public Product? Product { get; set; }
            public Guid OrderID { get; set; } // FK
            public int Quantity { get; set; }
            public decimal UnitPrice { get; set; }
            public int LocationID { get; set; } // FK
            public Location? Location { get; set; }
        }
    }
}