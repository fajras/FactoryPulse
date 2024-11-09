using System.ComponentModel.DataAnnotations;

namespace FIT_Api_Example.Data.Models
{
    public class Material
    {
        [Key]
        public int MaterialID { get; set; } // PK

        public string MaterialName { get; set; }
        public string UnitOfMeasure { get; set; }
        public decimal QuantityAvailable { get; set; }
        public decimal ReorderLevel { get; set; }
        public bool Status { get; set; } // Boolean

    }
}
