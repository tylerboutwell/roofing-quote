using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace backend.Migrations
{
    /// <inheritdoc />
    public partial class UpdateQuoteItem : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "SheetWidth",
                table: "Materials",
                newName: "SheetWidthInches");

            migrationBuilder.RenameColumn(
                name: "SheetLength",
                table: "Materials",
                newName: "SheetLengthInches");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "SheetWidthInches",
                table: "Materials",
                newName: "SheetWidth");

            migrationBuilder.RenameColumn(
                name: "SheetLengthInches",
                table: "Materials",
                newName: "SheetLength");
        }
    }
}
