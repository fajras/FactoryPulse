using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace RS1_2024_25.API.Migrations.TenantDb
{
    /// <inheritdoc />
    public partial class MultiTenantUpdateSeed : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Tenants",
                columns: new[] { "ID", "Name" },
                values: new object[,]
                {
                    { "admin", "Admin" },
                    { "cooperator", "Cooperator" },
                    { "customer", "Customer" },
                    { "supplier", "Supplier" },
                    { "worker", "Worker" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Tenants",
                keyColumn: "ID",
                keyValue: "admin");

            migrationBuilder.DeleteData(
                table: "Tenants",
                keyColumn: "ID",
                keyValue: "cooperator");

            migrationBuilder.DeleteData(
                table: "Tenants",
                keyColumn: "ID",
                keyValue: "customer");

            migrationBuilder.DeleteData(
                table: "Tenants",
                keyColumn: "ID",
                keyValue: "supplier");

            migrationBuilder.DeleteData(
                table: "Tenants",
                keyColumn: "ID",
                keyValue: "worker");
        }
    }
}
