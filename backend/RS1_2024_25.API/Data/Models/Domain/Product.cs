using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Product
    {
        [Key]
        public int ProductID { get; set; } // PK
        [ForeignKey(nameof(Machine))]
        public int MachineID { get; set; }
        [ForeignKey(nameof(Material))]
        public int MaterialID { get; set; }
        public string ProductName { get; set; }
        public string ProductDescription { get; set; }
        public decimal UnitPrice { get; set; }
        public string Process { get; set; }
        public string Category { get; set; }
        [ForeignKey(nameof(Facility))]
        public int FacilityID { get; set; }
        [InverseProperty("Product")]
        public List<ProductImage> ProductImages { get; set; }
    }
}
