using backend.Models;
using backend.Services;

namespace backend.Endpoints;

public static class QuoteEndpoints
{
    public static void MapQuoteEndpoints(this WebApplication app)
    {
        var quotes = app.MapGroup("/quotes");

        quotes.MapPost("/preview", PreviewQuote);

        static Ok<QuoteItem> PreviewQuote(QuoteItem item, PricingService pricingService)
        {
            item.TotalPrice = pricingService.CalculateTotalPrice(item);

            return TypedResults.Ok(item);
        }
    }
}