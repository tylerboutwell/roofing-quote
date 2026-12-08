using backend.Models;

namespace backend.Services;

public class PricingService
{
    public decimal CalculateTotalPrice(QuoteItem item)
    {
        decimal totalFeet = item.PieceLength * item.Quantity;

        return totalFeet * item.PricePerFoot;
    }
}