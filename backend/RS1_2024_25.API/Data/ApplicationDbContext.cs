using FIT_Api_Example.Data.Models;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data.Models;
using RS1_2024_25.API.Data.Models.Auth;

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
    public DbSet<Documents> Documents { get; set; }




    


    public DbSet<MyAppUser> MyAppUsers { get; set; }
    public DbSet<MyAuthenticationToken> MyAuthenticationTokens { get; set; }





    public ApplicationDbContext(
        DbContextOptions options) : base(options)
    {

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

        modelBuilder.Entity<Documents>().HasKey(d => new { d.DocumentID, d.ID });
        modelBuilder.Entity<OrderDetails>().HasKey(d => new { d.OrderDetailID, d.ProductID });
        modelBuilder.Entity<Product>().HasKey(d => new { d.MaterialID, d.ProductID });
        modelBuilder.Entity<PurchaseOrderDetails>().HasKey(d => new { d.OrderDetailID, d.ProductID });

        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.NoAction;
        }

        // modelBuilder.Entity<KorisnickiNalog>().UseTpcMappingStrategy();
    }
}