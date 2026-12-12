'use client';
import { useState, useEffect } from "react";
import { API_URL } from "@/lib/api";
import Link from "next/link";

type QuoteResult = {
    pricePerFoot: number;
    totalPrice: number;
};

type Material = {
    id: number;
    name: string;
    color: string;
    gauge: string;
};

export default function FlashingQuote() {
    const [form, setForm] = useState({
        developedWidth: "",
        pieceLength: "",
        quantity: "1",
        materialId: "",
    });

    const [result, setResult] = useState<QuoteResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [materials, setMaterials] = useState<Material[]>([]);

    const inputClass =
        "mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100";

    const labelClass = "text-sm font-medium text-zinc-700";

    useEffect(() => {
        async function fetchMaterials() {
            try {
                const response = await fetch(`${API_URL}/materials`);

                if (!response.ok) {
                    throw new Error("Failed to fetch materials");
                }

                const data: Material[] = await response.json();
                setMaterials(data);
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Failed to load materials"
                );
            }
        }

        fetchMaterials();
    }, []);

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        setForm({ ...form, [e.target.name]: e.target.value });
        setResult(null);
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setLoading(true);
        setError("");
        setResult(null);

        if (!API_URL) {
            setError("Backend URL is not configured.");
            setLoading(false);
            return;
        }

        const payload = {
            productName: "Flashing",
            developedWidth: Number(form.developedWidth),
            pieceLength: Number(form.pieceLength),
            quantity: Number(form.quantity),
            materialId: Number(form.materialId),
        };

        try {
            const response = await fetch(`${API_URL}/quotes/preview`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data: QuoteResult = await response.json();
            setResult(data);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-zinc-50 text-zinc-900">
            <header className="border-b border-zinc-200 bg-white">
                <div className="mx-auto max-w-6xl px-6 py-4">
                    <h1 className="text-lg font-semibold">
                        West Mobile Sheetmetal & Louver
                    </h1>
                    <p className="text-xs text-zinc-500">Shop Quoting</p>
                </div>
            </header>
            <div className="mx-auto max-w-6xl px-6 py-4">
                <Link
                    href="/"
                    className="mb-6 inline-block text-sm text-zinc-500 hover:text-zinc-900"
                >
                    ← Back to Home
                </Link>
                <h2 className="text-2xl font-semibold">Flashing Calculator</h2>
                <p className="mt-1 text-sm text-zinc-500">
                    Enter the product dimensions and material.
                </p>

                <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                    <form
                        onSubmit={handleSubmit}
                        className="rounded-lg border border-zinc-200 bg-white p-6"
                    >
                        <h3 className="font-semibold">Product Details</h3>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className={labelClass}>Developed Width (inches)</label>
                                <input
                                    className={inputClass}
                                    name="developedWidth"
                                    type="number"
                                    required
                                    value={form.developedWidth}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Piece Length (feet)</label>
                                <input
                                    className={inputClass}
                                    name="pieceLength"
                                    type="number"
                                    required
                                    value={form.pieceLength}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Quantity</label>
                                <input
                                    className={inputClass}
                                    name="quantity"
                                    type="number"
                                    min="1"
                                    step="1"
                                    required
                                    value={form.quantity}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Material</label>
                                <select
                                    className={inputClass}
                                    name="materialId"
                                    value={form.materialId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Material</option>
                                    {materials.map((material) => (
                                        <option key={material.id} value={material.id}>
                                            {material.name} - {material.color} ({material.gauge} ga)
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="my-7 border-t border-zinc-200" />

                        <h3 className="font-semibold">Quote Preview</h3>

                        <p className="mt-1 text-sm text-zinc-500">
                            Calculate the price based on your selected material and dimensions.
                        </p>

                        {error && (
                            <p className="mt-4 text-sm text-red-600">{error}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading || !materials.length}
                            className="mt-6 w-full rounded-md bg-cyan-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                        >
                            {loading ? "Calculating..." : "Preview Quote"}
                        </button>
                    </form>

                    <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-6">
                        <h3 className="font-semibold">Quote Summary</h3>

                        <div className="mt-6 border-t border-zinc-200 pt-5">
                            <p className="text-sm text-zinc-500">Product</p>
                            <p className="font-medium">Flashing</p>

                            <div className="mt-6">
                                <p className="text-sm text-zinc-500">Total Length</p>
                                <p className="font-medium">
                                    {form.pieceLength && form.quantity
                                        ? `${Number(form.pieceLength) * Number(form.quantity)} ft`
                                        : "—"}
                                </p>
                            </div>

                            <div className="mt-6">
                                <p className="text-sm text-zinc-500">Price per Foot</p>
                                <p className="font-medium">
                                    {result
                                        ? `$${result.pricePerFoot.toFixed(4)}`
                                        : "—"}
                                </p>
                            </div>

                            <div className="mt-6 border-t border-zinc-200 pt-5">
                                <p className="text-sm text-zinc-500">Estimated Total</p>
                                <p className="mt-1 text-3xl font-semibold">
                                    {result
                                        ? `$${result.totalPrice.toFixed(2)}`
                                        : "$0.00"}
                                </p>
                            </div>

                            {!result && (
                                <p className="mt-3 text-xs text-zinc-400">
                                    Preview your quote to see the calculated price.
                                </p>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}