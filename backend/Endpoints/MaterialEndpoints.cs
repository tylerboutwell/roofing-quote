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
        materials.MapPost("/", CreateMaterial);
        materials.MapPut("/{id}", UpdateMaterial);
        materials.MapDelete("/{id}", DeleteMaterial);

        static async Task<Ok<List<Material>>> GetMaterials(AppDbContext db)
        {
            var materials = await db.Materials.ToListAsync();
            return TypedResults.Ok(materials);
        }

        static async Task<Created<Material>> CreateMaterial(Material material, AppDbContext db)
        {
            db.Materials.Add(material);
            await db.SaveChangesAsync();

            return TypedResults.Created($"/materials/{material.Id}", material);
        }

        static async Task<Results<Ok<Material>, NotFound>> UpdateMaterial(
            int id, Material updatedMaterial, AppDbContext db)
        {
            var material = await db.Materials.FindAsync(id);

            if (material is null)
                return TypedResults.NotFound();

            material.Name = updatedMaterial.Name;
            material.Gauge = updatedMaterial.Gauge;
            material.Color = updatedMaterial.Color;
            material.SheetCost = updatedMaterial.SheetCost;

            await db.SaveChangesAsync();

            return TypedResults.Ok(material);
        }

        static async Task<Results<NoContent, NotFound>> DeleteMaterial(
            int id, AppDbContext db)
        {
            var material = await db.Materials.FindAsync(id);

            if (material is null)
                return TypedResults.NotFound();

            db.Materials.Remove(material);
            await db.SaveChangesAsync();

            return TypedResults.NoContent();
        }
    }
}