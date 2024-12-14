namespace RS1_2024_25.API.Data.Models.DTO
{
    public class FacilityDto
    {
        public int FacilityID { get; set; }
        public string FacilityName { get; set; }
        public bool Status { get; set; }
        public int NumberOfWorkers { get; set; }
        public int LocationID { get; set; }
        public int NumberOfOperations { get; set; }
     
    }
    public class GetFacilityDto
    {
        public int FacilityID { get; set; }
        public string FacilityName { get; set; }
        public int NumberOfWorkers { get; set; }
        public int LocationID { get; set; }
        public int NumberOfOperations { get; set; }
    }

    public class EditFacilityDto
    {
        public string FacilityName { get; set; }
        public int NumberOfWorkers { get; set; }
        public int NumberOfOperations { get; set; }
    }
}
