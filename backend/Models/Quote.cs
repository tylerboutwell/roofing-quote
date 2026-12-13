namespace backend.Models;

public class Quote
{
    public int Id { get; set; }
    public string? CustomerName { get; set; } = "";
    public string? CustomerContact { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public decimal TotalPrice { get; set; }
    public List<QuoteItem> Items { get; set; } = [];
}