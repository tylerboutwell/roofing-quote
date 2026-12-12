using backend.Models;
using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Http.HttpResults;

namespace backend.Endpoints;

public static class QuoteEndpoints
{
    public static void Map(this WebApplication app)
    {
        var quotes = app.MapGroup("/quotes");

        quotes.MapPost("/preview", PreviewQuote);

        static async Task<Ok<QuoteItem>> PreviewQuote(QuotePreviewDto quoteDto, PricingService pricingService)
        {
            var item = new QuoteItem
            {
                ProductName = quoteDto.ProductName,
                DevelopedWidth = quoteDto.DevelopedWidth,
                PieceLength = quoteDto.PieceLength,
                Quantity = quoteDto.Quantity,
                MaterialId = quoteDto.MaterialId,
                PricePerFoot = 0,
                TotalPrice = 0
            };

            item.TotalPrice = await pricingService.CalculateTotalPrice(item);

            return TypedResults.Ok(item);
        }
    }
}