namespace RS1_2024_25.API.Data.Models.DTO
{
    public class CreateCooperatorDto : CreateUserDto
    {
        public string CooperatorName { get; set; }
        public string CooperatorIdNumber { get; set; }
    }
}
