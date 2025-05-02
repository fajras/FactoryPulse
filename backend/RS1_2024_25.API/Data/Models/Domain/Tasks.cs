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
        public int PartsNeeded { get; set; }
        public int PartsWasted { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string Status { get; set; } 
        public string Priority { get; set; } 
        [ForeignKey(nameof(Order))]
        public int OrderID { get; set; }

    }
}
