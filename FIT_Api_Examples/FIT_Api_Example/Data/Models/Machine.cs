namespace FIT_Api_Example.Data.Models
{
    public class Machine
    {
        public int MachineID { get; set; } // PK
        public string MachineName { get; set; }
        public string MachineType { get; set; }
        public bool Status { get; set; } // Boolean

    }
}
