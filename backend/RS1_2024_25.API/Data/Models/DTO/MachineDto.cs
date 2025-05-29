namespace RS1_2024_25.API.Data.Models.DTO
{
    public class MachineDto
    {
        public class CreateMachineDto
        {
            public string MachineName { get; set; }
            public string MachineType { get; set; }
            public int FacilityID { get; set; } 
        }

        public class GetMachineDto
        {
            public int MachineID { get; set; }
            public string MachineName { get; set; }
            public string MachineType { get; set; }
            public bool Status { get; set; }
            public int FacilityID { get; set; }
        }

        public class FacilityMachineStatDto
        {
            public int FacilityID { get; set; }
            public string FacilityName { get; set; }
            public int MachineCount { get; set; }
        }
    }
}
