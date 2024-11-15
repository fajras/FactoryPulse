using System.ComponentModel.DataAnnotations;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Roles
    {
        [Key]
        public int RoleID { get; set; } 
        public string RoleName { get; set; } 
    }

}
