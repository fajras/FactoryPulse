using RS1_2024_25.API.Helper;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class ProductDto
    {
        public class ProductRequest 
        {
            public int ProductID { get; set; }
            public string ProductName { get; set; }
            public string ProductDescription { get; set; }
            public string[] ProductImages { get; set; }
            public decimal UnitPrice { get; set; }
            public string Process { get; set; }
            public string Category { get; set; }
            public int MaterialID { get; set; }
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
    }
}
