using System.ComponentModel.DataAnnotations;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Tenant
    {
        [Key]
        public string ID { get; set; }
        public string Name { get; set; }
 
    }
}
