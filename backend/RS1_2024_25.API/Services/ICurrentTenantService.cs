namespace RS1_2024_25.API.Services
{
   
        public interface ICurrentTenantService
        {
            string? TenantID { get; set; }
            public Task<bool> SetTenant(string tenant);
        }


    }

