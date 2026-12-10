using backend.Data;
using Microsoft.EntityFrameworkCore;
using backend.Models;
using Microsoft.AspNetCore.Http.HttpResults;

namespace backend.Endpoints;

public class MaterialEndpoints
{
    public static void Map(WebApplication app)
    {
        var materials = app.MapGroup("/materials");

        materials.MapGet("/", GetMaterials);

        static async Task<Ok<List<Material>>> GetMaterials(AppDbContext db)
        {
            var materials = await db.Materials.ToListAsync();
            return TypedResults.Ok(materials);
        }
    }
}