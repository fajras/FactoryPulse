using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.Enums;
using RS1_2024_25.API.Helper;
using System.ComponentModel.DataAnnotations;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class TaskDto
    {
        public class TaskRequest
        {
         
            [Required]
            public string TaskName { get; set; }
            [Required]
            public int AssignedTo { get; set; } // User ID
            [Required]
            public string PartsNeeded { get; set; }
            [Required]
            public string PartsWasted { get; set; }
            [Required]
            public DateTime StartDate { get; set; }
            [Required]
            public DateTime EndDate { get; set; }
            [Required]
            public TaskStatusEnum Status { get; set; } // e.g., "Pending", "In Progress", "Completed"
            [Required]
            public string Priority { get; set; } // e.g., "Low", "Medium", "High"
            [Required]
            public Guid OrderID { get; set; } // Foreign key to Order
        }
        public class TaskResponse
        {
            public int TaskID { get; set; }
            public string TaskName { get; set; }
            public int AssignedTo { get; set; } // User ID
            public string AssignedToName { get; set; } // Name of the user assigned to the task
            public string PartsNeeded { get; set; }
            public string PartsWasted { get; set; }
            public DateTime StartDate { get; set; }
            public DateTime EndDate { get; set; }
            public TaskStatusEnum Status { get; set; } // e.g., "Pending", "In Progress", "Completed"
            public string Priority { get; set; } // e.g., "Low", "Medium", "High"
            public Guid OrderID { get; set; } // Foreign key to Order
        }

        public class TaskGetAllRequest : MyPagedRequest
        {
            public TaskFilter Filter { get; set; } // e.g., "Pending", "In Progress", "Completed"
            public string FilterText { get; set; } // Text to filter tasks by name or assigned user
            public TaskStatusEnum Status { get; set; } 
        }
    }
}
