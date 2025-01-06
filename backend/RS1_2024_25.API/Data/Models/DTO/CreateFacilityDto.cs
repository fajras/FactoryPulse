using System.ComponentModel.DataAnnotations;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class CreateFacilityDto
    {
        public string FacilityName { get; set; }
        public int NumberOfWorkers { get; set; }
        public int NumberOfOperations { get; set; }
        public int LocationID { get; set; }
    }
}
