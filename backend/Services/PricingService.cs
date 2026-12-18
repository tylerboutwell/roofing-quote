using backend.Data;
using backend.Models;

namespace backend.Services;

public class PricingService(AppDbContext db)
{
    public async Task<FlashingPriceDto> CalculateTotalFlashingPrice(QuoteItem item)
    {
        var material = await db.Materials.FindAsync(item.MaterialId);

        decimal materialCostPerFoot =
            material!.SheetCost * (item.DevelopedWidth / material.SheetWidthInches)
            / (material.SheetLengthInches / 12);

        item.PricePerFoot = materialCostPerFoot * 2;

        decimal totalFeet = item.PieceLength * item.Quantity;

        decimal subtotal = Math.Round(totalFeet * item.PricePerFoot, 2,
        MidpointRounding.AwayFromZero);

        decimal tax = Math.Round(subtotal * 0.10m, 2, MidpointRounding.AwayFromZero);

        decimal total = subtotal + tax;

        return new FlashingPriceDto
        {
            PricePerFoot = item.PricePerFoot,
            Subtotal = subtotal,
            Tax = tax,
            TotalPrice = total
        };
    }

    public QuotePriceDto CalculateTotalQuotePrice(Quote quote)
    {
        ArgumentNullException.ThrowIfNull(quote);

        var subtotal = quote.Items?.Sum(item => item.TotalPrice) ?? 0m;

        var tax = Math.Round(
            subtotal * .10m,
            2,
            MidpointRounding.AwayFromZero
        );

        var totalPrice = subtotal + tax;

        return new QuotePriceDto
        {
            Subtotal = subtotal,
            Tax = tax,
            TotalPrice = totalPrice
        };
    }
}