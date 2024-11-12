namespace RS1_2024_25.API.Data.Models.DTO
{
    public class CreateCustomerDto : CreateUserDto
    {
        public string CompanyName { get; set; }
        public string CustomerIdNumber { get; set; }
    }
}
