using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FIT_Api_Example.Data.Models
{
    public class Machine
    {
        [Key]
        public int MachineID { get; set; } // PK

        public string MachineName { get; set; }
        public string MachineType { get; set; }
        public bool Status { get; set; } // Boolean

        [ForeignKey(nameof(Facility))]
        public int FacilityID { get; set; }

    }
}
