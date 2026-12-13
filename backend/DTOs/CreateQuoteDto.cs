namespace backend.DTOs;

public class CreateQuoteDto
{
    public string CustomerName { get; set; } = "";
    public string CustomerContact { get; set; } = "";

    public List<QuotePreviewDto> Items { get; set; } = [];
}