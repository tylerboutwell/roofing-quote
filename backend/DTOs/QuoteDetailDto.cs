using backend.Models;

public class QuoteDetailDto
{
    public int Id { get; set; }
    public string? CustomerName { get; set; }
    public string? CustomerContact { get; set; }
    public DateTime CreatedAt { get; set; }

    public decimal Subtotal { get; set; }
    public decimal Tax { get; set; }
    public decimal TotalPrice { get; set; }

    public List<QuoteItem> Items { get; set; } = [];
}