using RS1_2024_25.API.Services;

namespace RS1_2024_25.API.Middleware
{
        public class TenantResolver(RequestDelegate next)
        {
            public async Task InvokeAsync(HttpContext context, ICurrentTenantService currentTenant)
            {
                context.Request.Headers.TryGetValue("tenantId", out var tenantFromHeader);
                if (string.IsNullOrEmpty(tenantFromHeader) == false)
                {
                    await currentTenant.SetTenant(tenantFromHeader);
                }
                await next(context);
            }

        }

}
