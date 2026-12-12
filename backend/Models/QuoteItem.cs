namespace backend.Models;

public class QuoteItem
{
	public string ProductName { get; set; } = "";

	// Dimensions (inches) 
	public decimal DevelopedWidth { get; set; }
	public decimal PieceLength { get; set; }
	public int Quantity { get; set; }

	// Material specifications
	public int MaterialId { get; set; }

	// Pricing
	public decimal PricePerFoot { get; set; }
	public decimal TotalPrice { get; set; }
}