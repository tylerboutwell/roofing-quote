using System.Text.Json.Serialization;

namespace backend.Models;

public class QuoteItem
{
	public int Id { get; set; }
    public string ProductName { get; set; } = "";
	public string? Description { get; set; } = "";

    // Dimensions (inches) 
    public decimal DevelopedWidth { get; set; }
	public decimal PieceLength { get; set; }
	public int Quantity { get; set; }

	// Material specifications
	public int MaterialId { get; set; }

	// Pricing
    public decimal Subtotal { get; set; }
    public decimal Tax { get; set; }
    public decimal PricePerFoot { get; set; }
	public decimal TotalPrice { get; set; }

    // Quote relationship
    public int QuoteId { get; set; }

    [JsonIgnore]
    public Quote Quote { get; set; } = null!;
}