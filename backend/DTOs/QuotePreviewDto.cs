namespace backend.DTOs
{
    public class QuotePreviewDto
    {
        public string ProductName { get; set; } = "";
        public string? Description { get; set; } = "";
        public decimal DevelopedWidth { get; set; }
        public decimal PieceLength { get; set; }
        public int Quantity { get; set; }
        public int MaterialId { get; set; }
    }
}
