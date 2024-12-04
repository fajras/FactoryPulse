using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RS1_2024_25.API.Migrations
{
    /// <inheritdoc />
    public partial class DocumentChanges : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql(@"
                    EXEC sp_rename 'Documents.DocumentID', 'DocumentName', 'COLUMN';
                    ALTER TABLE Documents
                    DROP COLUMN ID 
                    GO
                    ALTER TABLE Documents
                    ADD ID INT NOT NULL IDENTITY(1,1)
                    GO
                    ALTER TABLE Documents
                    ADD CONSTRAINT PK_Documents PRIMARY KEY(ID)
                ");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {

        }
    }
}
