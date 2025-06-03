using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;
using System.Text;
using static RS1_2024_25.API.Data.Models.DTO.DocumentDto;
namespace RS1_2024_25.API.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class AESController(ApplicationDbContext _db) :ControllerBase
    {
        [HttpGet("{UserID}")]
        [Authorize(Roles = "Admin, Cooperator")]
        public async Task<ActionResult<AESResponseDto[]>> GetAESCreditentials([FromRoute] string UserID,CancellationToken cancellationToken)
        {

            AESResponseDto aESResponseDto = new AESResponseDto()
            {
                Key = UserID.Substring(0, 24),
                IV = Convert.ToBase64String(DocumentEncryption.IV)
            };

            return Ok(aESResponseDto);
        }
    }
}
