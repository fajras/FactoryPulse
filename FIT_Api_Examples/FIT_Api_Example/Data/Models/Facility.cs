using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FIT_Api_Example.Data.Models
{
    public class Facility
    {
        [Key]
        public int FacilityID { get; set; }

        public string FacilityName { get; set; }
        public bool Status { get; set; } // Boolean
        public int NumberOfWorkers { get; set; }

        [ForeignKey(nameof(Location))]
        public int LocationID { get; set; }

        public int NumberOfOperations { get; set; }

    }
}
