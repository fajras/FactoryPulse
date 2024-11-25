using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data.Models.Domain;

namespace RS1_2024_25.API.Data
{
    public class TenantDbContext : DbContext
    {
        public TenantDbContext(DbContextOptions<TenantDbContext> options) : base(options)
        {

        }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Tenant>().HasData(
                new Tenant { ID = "worker", Name = "Worker" },
                new Tenant { ID = "admin", Name = "Admin" },
                new Tenant { ID = "cooperator", Name = "Cooperator" },
                new Tenant { ID = "customer", Name = "Customer" },
                new Tenant { ID = "supplier", Name = "Supplier" }
            );
        }

        public DbSet<Tenant> Tenants { get; set; }
    }

}
