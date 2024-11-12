using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Product
    {
        public int ProductID { get; set; } // PK

        [ForeignKey(nameof(Material))]
        public int MaterialID { get; set; }

        public string ProductName { get; set; }
        public string ProductDescription { get; set; }
        public List<string> ProductImages { get; set; } // List<string> to store multiple image URLs
        public decimal UnitPrice { get; set; }
        public string Process { get; set; }
        public string Category { get; set; }

        [ForeignKey(nameof(Machine))]
        public int MachineID { get; set; }

    }
}
