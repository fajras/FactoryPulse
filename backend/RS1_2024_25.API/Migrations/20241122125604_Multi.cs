using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RS1_2024_25.API.Migrations
{
    /// <inheritdoc />
    public partial class Multi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            

            //migrationBuilder.AddColumn<string>(
            //    name: "TenantID",
            //    table: "Suppliers",
            //    type: "nvarchar(max)",
            //    nullable: false,
            //    defaultValue: "");

            //migrationBuilder.AlterColumn<int>(
            //    name: "Status",
            //    table: "Orders",
            //    type: "int",
            //    nullable: false,
            //    oldClrType: typeof(string),
            //    oldType: "nvarchar(max)");

            //migrationBuilder.AlterColumn<byte[]>(
            //    name: "Content",
            //    table: "Documents",
            //    type: "varbinary(max)",
            //    nullable: false,
            //    oldClrType: typeof(string),
            //    oldType: "nvarchar(max)");

            migrationBuilder.AddColumn<string>(
                name: "TenantID",
                table: "Customers",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "TenantID",
                table: "Cooperators",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            //migrationBuilder.AddPrimaryKey(
            //    name: "PK_Role",
            //    table: "Role",
            //    column: "RoleID");

            //migrationBuilder.CreateTable(
            //    name: "Tenants",
            //    columns: table => new
            //    {
            //        ID = table.Column<string>(type: "nvarchar(450)", nullable: false),
            //        Name = table.Column<string>(type: "nvarchar(max)", nullable: false)
            //    },
            //    constraints: table =>
            //    {
            //        table.PrimaryKey("PK_Tenants", x => x.ID);
            //    });

            //migrationBuilder.CreateTable(
            //    name: "Workers",
            //    columns: table => new
            //    {
            //        WorkerID = table.Column<int>(type: "int", nullable: false)
            //            .Annotation("SqlServer:Identity", "1, 1"),
            //        UserID = table.Column<int>(type: "int", nullable: false),
            //        Position = table.Column<string>(type: "nvarchar(max)", nullable: false),
            //        TenantID = table.Column<string>(type: "nvarchar(max)", nullable: false)
            //    },
            //    constraints: table =>
            //    {
            //        table.PrimaryKey("PK_Workers", x => x.WorkerID);
            //        table.ForeignKey(
            //            name: "FK_Workers_Users_UserID",
            //            column: x => x.UserID,
            //            principalTable: "Users",
            //            principalColumn: "UserID");
            //    });

            //migrationBuilder.CreateIndex(
            //    name: "IX_Workers_UserID",
            //    table: "Workers",
            //    column: "UserID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            //migrationBuilder.DropTable(
            //    name: "Tenants");

            //migrationBuilder.DropTable(
            //    name: "Workers");

            //migrationBuilder.DropPrimaryKey(
            //    name: "PK_Role",
            //    table: "Role");

            //migrationBuilder.DropColumn(
            //    name: "TenantID",
            //    table: "Suppliers");

            migrationBuilder.DropColumn(
                name: "TenantID",
                table: "Customers");

            migrationBuilder.DropColumn(
                name: "TenantID",
                table: "Cooperators");

            //migrationBuilder.RenameTable(
            //    name: "Role",
            //    newName: "Roles");

            //migrationBuilder.AlterColumn<string>(
            //    name: "Status",
            //    table: "Orders",
            //    type: "nvarchar(max)",
            //    nullable: false,
            //    oldClrType: typeof(int),
            //    oldType: "int");

            //migrationBuilder.AlterColumn<string>(
            //    name: "Content",
            //    table: "Documents",
            //    type: "nvarchar(max)",
            //    nullable: false,
            //    oldClrType: typeof(byte[]),
            //    oldType: "varbinary(max)");

            //migrationBuilder.AddPrimaryKey(
            //    name: "PK_Roles",
            //    table: "Roles",
            //    column: "RoleID");
        }
    }
}
