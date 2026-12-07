namespace backend.Models;

public class QuoteItem
{
	public string ProductName { get; set; } = "";

	// Dimensions
	public decimal DevelopedWidth { get; set; }
	public decimal PieceLength { get; set; }
	public int Quantity { get; set; }

	// Material specifications
	public string Material { get; set; } = "";
	public int Gauge { get; set; }
	public string Color { get; set; } = "";

	// Pricing
	public decimal PricePerFoot { get; set; }
	public decimal TotalPrice { get; set; }
}