using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Machine
    {
        [Key]
        public int MachineID { get; set; } 
        public string MachineName { get; set; }
        public string MachineType { get; set; }
        public bool Status { get; set; } 
        [ForeignKey(nameof(Facility))]
        public int FacilityID { get; set; }

    }
}
