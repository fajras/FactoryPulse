using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RS1_2024_25.API.Migrations
{
    /// <inheritdoc />
    public partial class icollectionnn2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // 1. Drop Primary Key (potrebno da bi mogli drop-ati kolonu)
            migrationBuilder.DropPrimaryKey(
                name: "PK_PurchaseOrderDetails",
                table: "PurchaseOrderDetails");

            // 2. Drop postojeću kolonu OrderDetailID
            migrationBuilder.DropColumn(
                name: "OrderDetailID",
                table: "PurchaseOrderDetails");

            // 3. Dodaj novu OrderDetailID kolonu s IDENTITY
            migrationBuilder.AddColumn<int>(
                    name: "OrderDetailID",
                    table: "PurchaseOrderDetails",
                    type: "int",
                    nullable: false,
                    defaultValue: 0)
                .Annotation("SqlServer:Identity", "1, 1"); // 🔥 OVO JE KLJUČNO

            // 4. Ponovo postavi OrderDetailID kao primarni ključ
            migrationBuilder.AddPrimaryKey(
                name: "PK_PurchaseOrderDetails",
                table: "PurchaseOrderDetails",
                column: "OrderDetailID");
        }


        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_PurchaseOrderDetails",
                table: "PurchaseOrderDetails");

            migrationBuilder.DropColumn(
                name: "OrderDetailID",
                table: "PurchaseOrderDetails");

            migrationBuilder.AddColumn<int>(
                name: "OrderDetailID",
                table: "PurchaseOrderDetails",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddPrimaryKey(
                name: "PK_PurchaseOrderDetails",
                table: "PurchaseOrderDetails",
                column: "OrderDetailID");
        }

    }
}
