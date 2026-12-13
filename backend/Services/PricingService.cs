using backend.Data;
using backend.Models;

namespace backend.Services;

public class PricingService(AppDbContext db)
{
    public async Task<decimal> CalculateTotalFlashingPrice(QuoteItem item)
    {
        var material = await db.Materials.FindAsync(item.MaterialId);

        decimal materialCostPerFoot =
            material!.SheetCost * (item.DevelopedWidth / material.SheetWidthInches)
            / (material.SheetLengthInches / 12);

        item.PricePerFoot = materialCostPerFoot * 2;

        decimal totalFeet = item.PieceLength * item.Quantity;

        return Math.Round(totalFeet * item.PricePerFoot, 2,
        MidpointRounding.AwayFromZero);
    }
}