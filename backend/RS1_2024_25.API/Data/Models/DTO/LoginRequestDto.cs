using System.ComponentModel.DataAnnotations;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class LoginRequestDto
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        public string Password { get; set; }
    }
}
