using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RS1_2024_25.API.Migrations
{
    /// <inheritdoc />
    public partial class ProductImagesTypeChange : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<byte[]>(
                name: "ImageA",
                table: "ProductImage",
                type: "varbinary(max)",
                nullable: false);

            migrationBuilder.DropColumn(name: "Image", table: "ProductImage");

            migrationBuilder.RenameColumn(
        name: "ImageA",
        table: "ProductImage",
        newName: "Image");

        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            
        }
    }
}
