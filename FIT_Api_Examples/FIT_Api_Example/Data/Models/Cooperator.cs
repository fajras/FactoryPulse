namespace FIT_Api_Example.Data.Models
{
    public class Cooperator
    {
        public int CooperatorID { get; set; } // PK
        public string CooperatorName { get; set; }
        public string CooperatorIdNumber { get; set; }
        public string ContactPerson { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public int LocationID { get; set; } // FK

    }
}
