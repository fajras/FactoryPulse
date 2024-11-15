using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Worker:IMustHaveTenant
    {
        [Key]
        public int WorkerID { get; set; }
        [ForeignKey(nameof(User))]
        public int UserID { get; set; }

        public string Position { get; set; }

        public User User { get; set; }


        //dodajemo u svaku klasu u kojoj treba i gore imust have tenant
        public string TenantID { get; set; }
    }
}
