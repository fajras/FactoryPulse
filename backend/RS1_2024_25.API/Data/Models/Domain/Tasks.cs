using RS1_2024_25.API.Data.Models.Enums;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Tasks
    {
        [Key]
        public int TaskID { get; set; }
        public string TaskName { get; set; }
        [ForeignKey(nameof(User))]
        public int AssignedTo { get; set; }
        public User? User { get; set; } // User object for the assigned user
        public string PartsNeeded { get; set; }
        public string PartsWasted { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public TaskStatusEnum Status { get; set; } 
        public string Priority { get; set; } 
        [ForeignKey(nameof(Order))]
        public Guid OrderID { get; set; }

    }
}
