namespace RS1_2024_25.API.Data.Models.DTO
{
    public class CreateUserDto
    {
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string Password { get; set; } 
        public int RoleID { get; set; }
        public string PhoneNumber { get; set; }
        public bool Status { get; set; }
        public int LocationID { get; set; }
    }

}
