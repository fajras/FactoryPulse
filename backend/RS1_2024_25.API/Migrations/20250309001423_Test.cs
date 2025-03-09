using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RS1_2024_25.API.Migrations
{
    /// <inheritdoc />
    public partial class Test : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "Image",
                table: "ProductImage",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(byte[]),
                oldType: "varbinary(max)");

            migrationBuilder.CreateIndex(
                name: "IX_Products_MachineID",
                table: "Products",
                column: "MachineID");

            migrationBuilder.CreateIndex(
                name: "IX_Products_MaterialID",
                table: "Products",
                column: "MaterialID");

            migrationBuilder.AddForeignKey(
                name: "FK_Products_Machines_MachineID",
                table: "Products",
                column: "MachineID",
                principalTable: "Machines",
                principalColumn: "MachineID");

            migrationBuilder.AddForeignKey(
                name: "FK_Products_Materials_MaterialID",
                table: "Products",
                column: "MaterialID",
                principalTable: "Materials",
                principalColumn: "MaterialID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Products_Machines_MachineID",
                table: "Products");

            migrationBuilder.DropForeignKey(
                name: "FK_Products_Materials_MaterialID",
                table: "Products");

            migrationBuilder.DropIndex(
                name: "IX_Products_MachineID",
                table: "Products");

            migrationBuilder.DropIndex(
                name: "IX_Products_MaterialID",
                table: "Products");

            migrationBuilder.AlterColumn<byte[]>(
                name: "Image",
                table: "ProductImage",
                type: "varbinary(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");
        }
    }
}
