using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FIT_Api_Example.Data.Models
{
    public class Tasks
    {
        [Key]
        public int TaskID { get; set; } // PK

        public string TaskName { get; set; }

        [ForeignKey(nameof(User))]
        public int AssignedTo { get; set; } // FK (UserID)

        public int PartsNeeded { get; set; }
        public int PartsWasted { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string Status { get; set; } // Enum
        public string Priority { get; set; } // Enum

        [ForeignKey(nameof(Order))]
        public int OrderID { get; set; }

    }
}
