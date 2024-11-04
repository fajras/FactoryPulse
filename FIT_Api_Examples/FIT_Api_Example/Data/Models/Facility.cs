namespace FIT_Api_Example.Data.Models
{
    public class Facility
    {
        public int FacilityID { get; set; }
        public string FacilityName { get; set; }
        public bool Status { get; set; } // Boolean
        public int NumberOfWorkers { get; set; }
        public int LocationID { get; set; }
        public int NumberOfOperations { get; set; }

    }
}
