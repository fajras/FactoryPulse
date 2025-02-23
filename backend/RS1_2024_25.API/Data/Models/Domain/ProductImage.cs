using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    [Table("ProductImage")]
    public class ProductImage
    {
        [Key]
        public int ProductImageID { get; set; }
        [ForeignKey(nameof(Product))]
        public int ProductID { get; set; }
        public Product Product { get; set; }
        public byte[] Image { get; set; }
    }
}
