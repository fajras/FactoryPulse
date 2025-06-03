using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RS1_2024_25.API.Migrations
{
    /// <inheritdoc />
    public partial class OrderLocationChangesV1 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {

            migrationBuilder.AddColumn<int>(
                name: "LocationID",
                table: "OrderDetails",
                type: "int",
                nullable: false,
                defaultValue: 0);


            migrationBuilder.CreateIndex(
                name: "IX_OrderDetails_LocationID",
                table: "OrderDetails",
                column: "LocationID");

            migrationBuilder.AddForeignKey(
                name: "FK_OrderDetails_Locations_LocationID",
                table: "OrderDetails",
                column: "LocationID",
                principalTable: "Locations",
                principalColumn: "LocationID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_OrderDetails_Locations_LocationID",
                table: "OrderDetails");

            migrationBuilder.DropIndex(
                name: "IX_OrderDetails_LocationID",
                table: "OrderDetails");

            migrationBuilder.DropColumn(
                name: "LocationID",
                table: "OrderDetails");
        }
    }
}
