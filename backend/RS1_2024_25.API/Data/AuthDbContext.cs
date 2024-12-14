using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;

namespace CodePulse.API.Data
{
    public class AuthDbContext : IdentityDbContext
    {
        public AuthDbContext(DbContextOptions<AuthDbContext> options) : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            var adminRoleId = "2b3b5f31-c1d6-4a82-8e1e-2c318c5bc98e";
            var workerRoleId = "3d4e2bfa-3a12-4df8-9fc5-bd45e2102a3c";
            var cooperatorRoleId = "f6d2f819-9b54-4a0b-8c5b-8dcaa84e1c8c";
            var customerRoleId = "a8e1f6b2-26d9-41a9-a0f7-eaf1b3c81c4a";
            var supplierRoleId = "45b9fb99-1c42-47cb-8f3b-e5f5c8990b3d";

            // Kreiramo liste za uloge
            var roles = new List<IdentityRole>
            {
                new IdentityRole
                {
                    Id = adminRoleId,
                    Name = "Admin",
                    NormalizedName = "Admin".ToUpper(),
                     ConcurrencyStamp = adminRoleId
                },
                new IdentityRole
                {
                    Id = workerRoleId,
                    Name = "Worker",
                    NormalizedName = "Worker".ToUpper(),
                     ConcurrencyStamp = workerRoleId
                },
                new IdentityRole
                {
                    Id = cooperatorRoleId,
                    Name = "Cooperator",
                    NormalizedName = "Cooperator".ToUpper(),
                     ConcurrencyStamp = cooperatorRoleId
                },
                new IdentityRole
                {
                    Id = customerRoleId,
                    Name = "Customer",
                    NormalizedName = "Customer".ToUpper(),
                     ConcurrencyStamp = customerRoleId
                },
                new IdentityRole
                {
                    Id = supplierRoleId,
                    Name = "Supplier",
                    NormalizedName = "Supplier".ToUpper(),
                     ConcurrencyStamp = supplierRoleId
                }
            };

            // Seed roles
            builder.Entity<IdentityRole>().HasData(roles);

            // Create admin 
            var adminUserId = "b5b77b5d-65b6-4f32-93f4-3f76b14e6f3c";
            var workerUserId = "work7b5d-65b6-4f32-93f4-126sko5e6f3c";
            var supplierUserId = "sub77b5d-65b6-4f32-93f4-126sko5sdf1c";
            var cooperatorUserId = "coo77bhd-65b6-4f32-93f4-126s3o2e6f5c";
            var customerUserId = "cust7bhd-65b6-4f32-93f4-hs03mg2e6f5c";

            var adminUser = new IdentityUser
            {
                Id = adminUserId,
                Email = "admin@factorypulse.com",
                NormalizedEmail = "ADMIN@FACTORYPULSE.COM",
            };

            var workerUser = new IdentityUser
            {
                Id = workerUserId,
                Email = "worker@factorypulse.com",
                NormalizedEmail = "WORKER@FACTORYPULSE.COM",
            };

            var supplierUser = new IdentityUser
            {
                Id = supplierUserId,
                Email = "supplier@factorypulse.com",
                NormalizedEmail = "SUPPLIER@FACTORYPULSE.COM",
            };

            var cooperatorUser = new IdentityUser
            {
                Id = cooperatorUserId,
                Email = "cooperator@factorypulse.com",
                NormalizedEmail = "COOPERATOR@FACTORYPULSE.COM",
            };

            var customerUser = new IdentityUser
            {
                Id = customerUserId,
                Email = "customer@factorypulse.com",
                NormalizedEmail = "CUSTOMER@FACTORYPULSE.COM",
            };




            // Generate hash
            adminUser.PasswordHash = new PasswordHasher<IdentityUser>().HashPassword(adminUser, "admin");
            adminUser.PasswordHash = new PasswordHasher<IdentityUser>().HashPassword(workerUser, "test");
            adminUser.PasswordHash = new PasswordHasher<IdentityUser>().HashPassword(supplierUser, "test");
            adminUser.PasswordHash = new PasswordHasher<IdentityUser>().HashPassword(cooperatorUser, "test");
            adminUser.PasswordHash = new PasswordHasher<IdentityUser>().HashPassword(customerUser, "test");

            // Seed admin
            builder.Entity<IdentityUser>().HasData(adminUser);
            builder.Entity<IdentityUser>().HasData(workerUser);
            builder.Entity<IdentityUser>().HasData(supplierUser);
            builder.Entity<IdentityUser>().HasData(cooperatorUser);
            builder.Entity<IdentityUser>().HasData(customerUser);

            // Add roles
            var adminRoles = new List<IdentityUserRole<string>>
            {
                new ()
                {
                    UserId = adminUserId,
                    RoleId = adminRoleId
                },
                new ()
                {
                    UserId = adminUserId,
                    RoleId = workerRoleId
                },
                new ()
                {
                    UserId = adminUserId,
                    RoleId = supplierRoleId
                },
                new ()
                {
                    UserId = adminUserId,
                    RoleId = customerRoleId
                },
                  new ()
                {
                    UserId = adminUserId,
                    RoleId = cooperatorRoleId
                }
            };

            var workerRoles = new List<IdentityUserRole<string>>
            {
               
                new ()
                {
                    UserId = workerUserId,
                    RoleId = workerRoleId
                }
            };

            var supplierRoles = new List<IdentityUserRole<string>>
            {

                new ()
                {
                    UserId = supplierUserId,
                    RoleId = supplierRoleId
                }
            };

            var cooperatorRoles = new List<IdentityUserRole<string>>
            {

                new ()
                {
                    UserId = cooperatorUserId,
                    RoleId = cooperatorRoleId
                }
            };

            var customerRoles = new List<IdentityUserRole<string>>
            {

                new ()
                {
                    UserId = customerUserId,
                    RoleId = customerRoleId
                }
            };

            builder.Entity<IdentityUserRole<string>>().HasData(adminRoles);
            builder.Entity<IdentityUserRole<string>>().HasData(workerRoles);
            builder.Entity<IdentityUserRole<string>>().HasData(supplierRoles);
            builder.Entity<IdentityUserRole<string>>().HasData(cooperatorRoles);
            builder.Entity<IdentityUserRole<string>>().HasData(customerRoles);
        }
    }
}
