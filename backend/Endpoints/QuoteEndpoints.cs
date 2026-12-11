using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Http.HttpResults;

namespace backend.Endpoints;

public static class QuoteEndpoints
{
    public static void Map(this WebApplication app)
    {
        var quotes = app.MapGroup("/quotes");

        quotes.MapPost("/preview", PreviewQuote);

        static async Task<Ok<QuoteItem>> PreviewQuote(QuoteItem item, PricingService pricingService)
        {
            item.TotalPrice = await pricingService.CalculateTotalPrice(item);

            return TypedResults.Ok(item);
        }
    }
}