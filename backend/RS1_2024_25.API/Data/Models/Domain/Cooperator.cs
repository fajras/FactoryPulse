using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{

    public class Cooperator:IMustHaveTenant
    {
        [Key]
        public int CooperatorID { get; set; } 
        [ForeignKey(nameof(User))]
        public int UserID { get; set; } 
        public string CooperatorName { get; set; }
        public string CooperatorIdNumber { get; set; }


        public User User { get; set; }
        public string TenantID { get; set; }
    }
}
