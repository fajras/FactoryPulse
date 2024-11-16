using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;

namespace RS1_2024_25.API.Services
{
    public class CurrentTenantService(TenantDbContext context) : ICurrentTenantService
    {
        public string? TenantID { get; set; }

        public async Task<bool> SetTenant(string tenant)
        {
            var tenantInfo = await context.Tenants.Where(x => x.ID == tenant).FirstOrDefaultAsync();

            if (tenantInfo != null)
            {
                TenantID = tenantInfo.ID;
                return true;
            }
            else
            {
                throw new Exception("Invalid tenant ID");
            }
        }
    }
}
