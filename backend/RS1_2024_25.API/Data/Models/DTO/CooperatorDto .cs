namespace RS1_2024_25.API.Data.Models.DTO
{
    public class CooperatorDto
    {
        public int CooperatorID { get; set; }
        public int UserID { get; set; }
        public string CooperatorName { get; set; }
        public string CooperatorIdNumber { get; set; }

        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public bool Status { get; set; }
        public int LocationID { get; set; }
    }

    public class EditCooperatorDto
    {
        public string CooperatorName { get; set; }
        public string CooperatorIdNumber { get; set; }

        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
       
    }
  
    public class GetAllCooperatorsDto
    {
        public int Id { get; set; }
        public string CooperatorName { get; set; }
        public string CooperatorIdNumber { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
    }

}
