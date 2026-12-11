namespace backend.Models;

public class Material
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Gauge { get; set; } = "";
    public string Color { get; set; } = "";
    public decimal SheetCost { get; set; }
    public decimal SheetWidthInches { get; set; } = 48;
    public decimal SheetLengthInches { get; set; } = 120;
}