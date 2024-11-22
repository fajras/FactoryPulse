using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using RS1_2024_25.API.Data.Models;
using RS1_2024_25.API.Data.Models.Auth;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Services;

namespace RS1_2024_25.API.Data;

public class ApplicationDbContext : DbContext
{
    public DbSet<User> Users { get; set; }
    public DbSet<Customer> Customers { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<Material> Materials { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderDetails> OrderDetails { get; set; }
    public DbSet<PurchaseOrderDetails> PurchaseOrderDetails { get; set; }
    public DbSet<Machine> Machines { get; set; }
    public DbSet<Supplier> Suppliers { get; set; }
    public DbSet<Cooperator> Cooperators { get; set; }
    public DbSet<PurchaseOrder> PurchaseOrders { get; set; }
    public DbSet<Tasks> Tasks { get; set; }
    public DbSet<Facility> Facilities { get; set; }
    public DbSet<Location> Locations { get; set; }
    public DbSet<Document> Documents { get; set; }



    public DbSet<Worker> Workers { get; set; }
    public DbSet<Tenant> Tenants { get; set; }







    public DbSet<MyAppUser> MyAppUsers { get; set; }
    public DbSet<MyAuthenticationToken> MyAuthenticationTokens { get; set; }




    public string CurrentTenantID;

    public ApplicationDbContext(
        DbContextOptions<ApplicationDbContext> options, ICurrentTenantService currentTenantService) : base(options)
    {
        CurrentTenantID= currentTenantService.TenantID;
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Material>()
       .Property(m => m.QuantityAvailable)
       .HasPrecision(18, 2); 

        modelBuilder.Entity<Material>()
            .Property(m => m.ReorderLevel)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Order>()
            .Property(o => o.TotalAmount)
            .HasPrecision(18, 2);

        modelBuilder.Entity<OrderDetails>()
            .Property(od => od.UnitPrice)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Product>()
            .Property(p => p.UnitPrice)
            .HasPrecision(18, 2);

        modelBuilder.Entity<PurchaseOrderDetails>()
            .Property(pod => pod.UnitPrice)
            .HasPrecision(18, 2);

        modelBuilder.Entity<OrderDetails>()
      .Property(od => od.UnitPrice)
      .HasPrecision(18, 2);

        modelBuilder.Entity<Product>()
            .Property(p => p.UnitPrice)
            .HasPrecision(18, 2);

        modelBuilder.Entity<PurchaseOrderDetails>()
            .Property(pod => pod.UnitPrice)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Document>().HasKey(d => new { d.DocumentID, d.ID });
        modelBuilder.Entity<OrderDetails>().HasKey(d => new { d.OrderDetailID, d.ProductID });
        modelBuilder.Entity<Product>().HasKey(d => new { d.MaterialID, d.ProductID });
        modelBuilder.Entity<PurchaseOrderDetails>().HasKey(d => new { d.OrderDetailID, d.ProductID });

        modelBuilder.Entity<Role>().HasData(
       new Role { RoleID = 1, RoleName = "Admin" },
       new Role { RoleID = 2, RoleName = "Worker" },
       new Role { RoleID = 3, RoleName = "Cooperator" },
       new Role { RoleID = 4, RoleName = "Customer" },
       new Role { RoleID = 5, RoleName = "Supplier" }
   );
        modelBuilder.Entity<Worker>().HasQueryFilter(a => a.TenantID == CurrentTenantID);
        modelBuilder.Entity<Supplier>().HasQueryFilter(a => a.TenantID == CurrentTenantID);
        modelBuilder.Entity<Cooperator>().HasQueryFilter(a => a.TenantID == CurrentTenantID);
        modelBuilder.Entity<Customer>().HasQueryFilter(a => a.TenantID == CurrentTenantID);
        modelBuilder.Entity<Order>().HasQueryFilter(a => a.TenantID == CurrentTenantID);


        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.NoAction;
        }

        // modelBuilder.Entity<KorisnickiNalog>().UseTpcMappingStrategy();
    }
    public override int SaveChanges()
    {
        foreach (var entry in ChangeTracker.Entries<IMustHaveTenant>().ToList())
        {
            switch (entry.State)
            {
                case EntityState.Added:
                case EntityState.Modified:
                    entry.Entity.TenantID = CurrentTenantID;
                    break;
            }
        }
        var result = base.SaveChanges();
        return result;
    }


}