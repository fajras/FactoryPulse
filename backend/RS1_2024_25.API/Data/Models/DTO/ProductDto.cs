using RS1_2024_25.API.Helper;
using System.ComponentModel.DataAnnotations;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class ProductDto
    {
        public class ProductRequest 
        {
            [Required]
            public int ProductID { get; set; }
            [Required]
            public string ProductName { get; set; }
            [Required]
            public string ProductDescription { get; set; }
            [Required]
            public string[] ProductImages { get; set; }
            [Required]
            public decimal UnitPrice { get; set; }
            [Required]
            public string Process { get; set; }
            [Required]
            public string Category { get; set; }
            [Required]
            public int MaterialID { get; set; }
            [Required]
            public int MachineID { get; set; }
        }

        public class ProductResponse
        {
            public int ProductID { get; set; }
            public string ProductName { get; set; }
            public string ProductDescription { get; set; }
            public string[] ProductImages { get; set; }
            public decimal UnitPrice { get; set; }
            public string Process { get; set; }
            public string Category { get; set; }
            public int MaterialID { get; set; }
            public string MaterialName { get; set; }
            public int MachineID { get; set; }
            public string MachineName { get; set; }
            public int FacilityID { get; set; }
        }

        public class ProductGetAllResponse
        {
            public int ProductID { get; set; }
            public decimal UnitPrice { get; set; }
            public string ProductName { get; set; }
        }
    }
}
