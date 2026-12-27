using backend.Data;
using backend.DTOs;
using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace backend.Endpoints;

public static class QuoteEndpoints
{
    public static void Map(this WebApplication app)
    {
        var quotes = app.MapGroup("/quotes");

        quotes.MapPost("/preview", PreviewQuote);
        quotes.MapPost("/", SaveQuote);
        quotes.MapGet("/", GetQuotes);
        quotes.MapGet("/{id}", GetQuote);
        quotes.MapDelete("/{id}", DeleteQuote);

        static async Task<Ok<FlashingPriceDto>> PreviewQuote(QuotePreviewDto quoteDto, PricingService pricingService)
        {
            var item = new QuoteItem
            {
                ProductName = quoteDto.ProductName,
                Description = quoteDto.Description,
                DevelopedWidth = quoteDto.DevelopedWidth,
                PieceLength = quoteDto.PieceLength,
                Quantity = quoteDto.Quantity,
                MaterialId = quoteDto.MaterialId,
                PricePerFoot = 0,
                TotalPrice = 0
            };

            

            var price = await pricingService.CalculateTotalFlashingPrice(item);

            return TypedResults.Ok(price);
        }

        static async Task<Created<QuotePriceDto>> SaveQuote(CreateQuoteDto quoteDto, AppDbContext dbContext, PricingService pricingService)
        {
            var quote = new Quote
            {
                CustomerName = quoteDto.CustomerName,
                CustomerContact = quoteDto.CustomerContact
            };

            foreach (var itemDto in quoteDto.Items)
            {
                var item = new QuoteItem
                {
                    ProductName = itemDto.ProductName,
                    Description = itemDto.Description,
                    DevelopedWidth = itemDto.DevelopedWidth,
                    PieceLength = itemDto.PieceLength,
                    Quantity = itemDto.Quantity,
                    MaterialId = itemDto.MaterialId
                };

                var priceDto = await pricingService.CalculateTotalFlashingPrice(item);

                item.Subtotal = priceDto.Subtotal;
                item.Tax = priceDto.Tax;
                item.TotalPrice = priceDto.TotalPrice;

                quote.Items.Add(item);
            }
            var quotePriceDto = pricingService.CalculateTotalQuotePrice(quote);

            quote.TotalPrice = quotePriceDto.TotalPrice;

            dbContext.Quotes.Add(quote);

            await dbContext.SaveChangesAsync();

            quotePriceDto.Id = quote.Id;

            return TypedResults.Created($"/quotes/{quote.Id}", quotePriceDto);
        }

        static async Task<Ok<List<Quote>>> GetQuotes(AppDbContext dbContext)
        {
            var quotes = await dbContext.Quotes
                .Include(q => q.Items)
                .OrderByDescending(q => q.CreatedAt)
                .ToListAsync();

            return TypedResults.Ok(quotes);
        }

        static async Task<Results<Ok<QuoteDetailDto>, NotFound>> GetQuote(
    int id,
    AppDbContext dbContext,
    PricingService pricingService)
        {
            var quote = await dbContext.Quotes
                .Include(q => q.Items)
                .FirstOrDefaultAsync(q => q.Id == id);

            if (quote == null)
            {
                return TypedResults.NotFound();
            }

            var priceDto = pricingService.CalculateTotalQuotePrice(quote);

            var quoteDto = new QuoteDetailDto
            {
                Id = quote.Id,
                CustomerName = quote.CustomerName,
                CustomerContact = quote.CustomerContact,
                CreatedAt = quote.CreatedAt,
                Subtotal = priceDto.Subtotal,
                Tax = priceDto.Tax,
                TotalPrice = priceDto.TotalPrice,
                Items = quote.Items
            };

            return TypedResults.Ok(quoteDto);
        }

        static async Task<Results<NoContent, NotFound>> DeleteQuote(int id, AppDbContext dbContext)
        {
            var quote = await dbContext.Quotes.FindAsync(id);
            if (quote == null)
            {
                return TypedResults.NotFound();
            }
            dbContext.Quotes.Remove(quote);
            await dbContext.SaveChangesAsync();
            return TypedResults.NoContent();
        }
    }
}