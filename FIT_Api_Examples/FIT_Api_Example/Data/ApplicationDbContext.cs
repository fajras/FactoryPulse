using FIT_Api_Example.Data.Models;
using Microsoft.EntityFrameworkCore;

namespace FIT_Api_Example.Data;

public class ApplicationDbContext : DbContext
{
    public DbSet<City> Cities { get; set; }
    public DbSet<Country> Countries{ get; set; }
    public DbSet<MyAppUser> MyAppUsers { get; set; }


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





    public ApplicationDbContext(
        DbContextOptions options) : base(options)
    {

    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.NoAction;
        }

       // modelBuilder.Entity<KorisnickiNalog>().UseTpcMappingStrategy();
    }
}