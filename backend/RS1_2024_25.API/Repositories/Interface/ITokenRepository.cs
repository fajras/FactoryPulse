using Microsoft.AspNetCore.Identity;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface ITokenRepository
    {
        string CreateJwtToken(IdentityUser user, List<string> roles);
    }
}
