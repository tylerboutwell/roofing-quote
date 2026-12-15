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

        static async Task<Ok<QuoteItem>> PreviewQuote(QuotePreviewDto quoteDto, PricingService pricingService)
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

            item.TotalPrice = await pricingService.CalculateTotalFlashingPrice(item);

            return TypedResults.Ok(item);
        }

        static async Task<Created<Quote>> SaveQuote(CreateQuoteDto quoteDto, AppDbContext dbContext, PricingService pricingService)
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
                item.TotalPrice = await pricingService.CalculateTotalFlashingPrice(item);
                quote.Items.Add(item);
            }
            quote.TotalPrice = quote.Items.Sum(i => i.TotalPrice);
            dbContext.Quotes.Add(quote);
            await dbContext.SaveChangesAsync();
            return TypedResults.Created($"/quotes/{quote.Id}", quote);
        }

        static async Task<Ok<List<Quote>>> GetQuotes(AppDbContext dbContext)
        {
            var quotes = await dbContext.Quotes
                .Include(q => q.Items)
                .OrderByDescending(q => q.CreatedAt)
                .ToListAsync();

            return TypedResults.Ok(quotes);
        }

        static async Task<Results<Ok<Quote>, NotFound>> GetQuote(int id, AppDbContext dbContext)
        {
            var quote = await dbContext.Quotes
                .Include(q => q.Items)
                .FirstOrDefaultAsync(q => q.Id == id);

            if (quote == null)
            {
                return TypedResults.NotFound();
            }

            return TypedResults.Ok(quote);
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