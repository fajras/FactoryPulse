
namespace RS1_2024_25.API.Data.Models.DTO
{
    public class LoginResponseDto
    {
        public string Email { get; set; }
        public string Token { get; set; }
        public string ID { get; set; }
        public string Role { get; set; }
        public string? UserName { get; set; }
    }
}
