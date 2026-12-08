'use client';
import { useState } from "react";
import { API_URL } from "@/lib/api";

type QuoteResult = {
    totalPrice: number;
};

export default function SidewallQuote() {
    const [form, setForm] = useState({
        developedWidth: "",
        pieceLength: "",
        quantity: "1",
        material: "Galvanized",
        gauge: "26",
        color: "Unpainted",
        pricePerFoot: "",
    });

    const [result, setResult] = useState<QuoteResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const inputClass =
        "mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100";

    const labelClass = "text-sm font-medium text-zinc-700";

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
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
            productName: "Sidewall Flashing",
            developedWidth: Number(form.developedWidth),
            pieceLength: Number(form.pieceLength),
            quantity: Number(form.quantity),
            material: form.material,
            gauge: Number(form.gauge),
            color: form.color,
            pricePerFoot: Number(form.pricePerFoot),
            totalPrice: 0,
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

            <div className="mx-auto max-w-6xl px-6 py-10">
                <h2 className="text-2xl font-semibold">Sidewall Flashing Quote</h2>
                <p className="mt-1 text-sm text-zinc-500">
                    Enter the product details and pricing information.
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
                                    min="0.01"
                                    step="0.25"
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
                                    min="0.01"
                                    step="0.25"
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
                                <input
                                    className={inputClass}
                                    name="material"
                                    value={form.material}
                                    required
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Gauge</label>
                                <input
                                    className={inputClass}
                                    name="gauge"
                                    type="number"
                                    min="1"
                                    required
                                    value={form.gauge}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Color</label>
                                <input
                                    className={inputClass}
                                    name="color"
                                    value={form.color}
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="my-7 border-t border-zinc-200" />

                        <h3 className="font-semibold">Pricing</h3>

                        <div className="mt-5 max-w-sm">
                            <label className={labelClass}>Price per Foot ($)</label>
                            <input
                                className={inputClass}
                                name="pricePerFoot"
                                type="number"
                                min="0"
                                step="0.01"
                                required
                                value={form.pricePerFoot}
                                onChange={handleChange}
                            />
                        </div>

                        {error && (
                            <p className="mt-4 text-sm text-red-600">{error}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-8 w-full rounded-md bg-cyan-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                        >
                            {loading ? "Calculating..." : "Calculate Quote"}
                        </button>
                    </form>

                    <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-6">
                        <h3 className="font-semibold">Quote Summary</h3>

                        <div className="mt-6 border-t border-zinc-200 pt-5">
                            <p className="text-sm text-zinc-500">Product</p>
                            <p className="font-medium">Sidewall Flashing</p>

                            <div className="mt-6">
                                <p className="text-sm text-zinc-500">Total Length</p>
                                <p className="font-medium">
                                    {form.pieceLength && form.quantity
                                        ? `${Number(form.pieceLength) * Number(form.quantity)} ft`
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
                                    Calculate your quote to see the total.
                                </p>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}
