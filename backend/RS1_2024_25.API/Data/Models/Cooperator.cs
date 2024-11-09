using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FIT_Api_Example.Data.Models
{
    
    public class Cooperator
    {
        [Key]
        public int CooperatorID { get; set; } // PK
        public string CooperatorName { get; set; }
        public string CooperatorIdNumber { get; set; }
        public string ContactPerson { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }

        [ForeignKey(nameof(Location))]
        public int LocationID { get; set; } // FK

    }
}
