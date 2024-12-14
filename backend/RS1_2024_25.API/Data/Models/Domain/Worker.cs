using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Worker
    {
        [Key]
        public int WorkerID { get; set; }
        [ForeignKey(nameof(User))]
        public int UserID { get; set; }

        public string Position { get; set; }

        public User User { get; set; }


       
    }
}
