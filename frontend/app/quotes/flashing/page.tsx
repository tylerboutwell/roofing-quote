
'use client';

import { useState, useEffect } from "react";
import type { ChangeEvent } from "react";
import { API_URL, apiFetch } from "@/lib/api";
import Link from "next/link";

type QuoteResult = {
    pricePerFoot: number;
    subtotal: number;
    tax: number;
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
        description: "",
        developedWidth: "",
        pieceLength: "10",
        quantity: "1",
        materialId: "",
    });

    const [result, setResult] = useState<QuoteResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [materialsLoading, setMaterialsLoading] = useState(true);
    const [calculationError, setCalculationError] = useState("");
    const [materialsError, setMaterialsError] = useState("");
    const [materials, setMaterials] = useState<Material[]>([]);

    const inputClass =
        "mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100";

    const labelClass = "text-sm font-medium text-zinc-700";

    // Load materials
    useEffect(() => {
        const controller = new AbortController();

        async function fetchMaterials() {
            try {
                const response = await apiFetch(`${API_URL}/materials`, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch materials.");
                }

                const data: Material[] = await response.json();
                setMaterials(data);
            } catch (err) {
                if (controller.signal.aborted) return;

                setMaterialsError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load materials."
                );
            } finally {
                if (!controller.signal.aborted) {
                    setMaterialsLoading(false);
                }
            }
        }

        fetchMaterials();

        return () => controller.abort();
    }, []);

    // Handle input changes
    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target;

        setForm(previous => ({
            ...previous,
            [name]: value,
        }));
    }

    // Automatically calculate price when inputs change
    useEffect(() => {
        const developedWidth = Number(form.developedWidth);
        const pieceLength = Number(form.pieceLength);
        const quantity = Number(form.quantity);
        const materialId = Number(form.materialId);

        // Wait until all inputs are valid
        if (
            !form.developedWidth ||
            !form.pieceLength ||
            !form.quantity ||
            !form.materialId ||
            !Number.isFinite(developedWidth) ||
            developedWidth <= 0 ||
            !Number.isFinite(pieceLength) ||
            pieceLength <= 0 ||
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            !Number.isInteger(materialId) ||
            materialId < 1
        ) {
            setResult(null);
            setLoading(false);
            setCalculationError("");
            return;
        }

        if (!API_URL) {
            setResult(null);
            setLoading(false);
            setCalculationError("Backend URL is not configured.");
            return;
        }

        const controller = new AbortController();

        setResult(null);
        setLoading(true);
        setCalculationError("");

        // Wait briefly before sending the request
        const timeout = setTimeout(async () => {
            try {
                const response = await apiFetch(`${API_URL}/quotes/preview`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        productName: "Flashing",
                        developedWidth,
                        pieceLength,
                        quantity,
                        materialId,
                    }),
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error("Unable to calculate flashing price.");
                }

                const data: QuoteResult = await response.json();
                setResult(data);

            } catch (err) {
                if (controller.signal.aborted) return;

                setCalculationError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 350);

        return () => {
            clearTimeout(timeout);
            controller.abort();
        };
    }, [
        form.developedWidth,
        form.pieceLength,
        form.quantity,
        form.materialId,
    ]);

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
                    ← Home
                </Link>

                <h2 className="text-2xl font-semibold">Flashing Calculator</h2>
                <p className="mt-1 text-sm text-zinc-500">
                    Enter the product dimensions and material.
                </p>

                <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                    <div className="rounded-lg border border-zinc-200 bg-white p-6">
                        <h3 className="font-semibold">Product Details</h3>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className={labelClass}>
                                    Total Width (inches)
                                </label>
                                <input
                                    className={inputClass}
                                    name="developedWidth"
                                    type="number"
                                    min="0.01"
                                    step="any"
                                    value={form.developedWidth}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Piece Length (feet)
                                </label>
                                <input
                                    className={inputClass}
                                    name="pieceLength"
                                    type="number"
                                    min="0.01"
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
                                    disabled={materialsLoading}
                                >
                                    <option value="">
                                        {materialsLoading
                                            ? "Loading materials..."
                                            : "Select Material"}
                                    </option>

                                    {materials.map(material => (
                                        <option
                                            key={material.id}
                                            value={material.id}
                                        >
                                            {material.name} - {material.color} ({material.gauge} ga)
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="my-7 border-t border-zinc-200" />

                        <h3 className="font-semibold">Quote Preview</h3>

                        <p className="mt-1 text-sm text-zinc-500">
                            Prices update automatically as you change the product details.
                        </p>

                        {materialsError && (
                            <p className="mt-4 text-sm text-red-600">
                                {materialsError}
                            </p>
                        )}

                        {calculationError && (
                            <p className="mt-4 text-sm text-red-600">
                                {calculationError}
                            </p>
                        )}
                    </div>

                    <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-6">
                        <h3 className="font-semibold">Quote Summary</h3>

                        <div className="mt-6 border-t border-zinc-200 pt-5">
                            <p className="text-sm text-zinc-500">Product</p>
                            <p className="font-medium">Flashing</p>

                            <div className="mt-6">
                                <p className="text-sm text-zinc-500">Total Length</p>
                                <p className="font-medium">
                                    {form.pieceLength &&
                                        Number(form.pieceLength) > 0 &&
                                        Number(form.quantity) >= 1
                                        ? `${Number(form.pieceLength) * Number(form.quantity)} ft`
                                        : "—"}
                                </p>
                            </div>

                            <div className="mt-6">
                                <p className="text-sm text-zinc-500">Price per Foot</p>
                                <p className="font-medium">
                                    {loading
                                        ? "Calculating..."
                                        : result
                                            ? `$${result.pricePerFoot.toFixed(2)}`
                                            : "—"}
                                </p>
                            </div>

                            <div className="mt-6 border-t border-zinc-200 pt-5 space-y-4">
                                <div className="flex justify-between">
                                    <p className="text-sm text-zinc-500">Subtotal</p>
                                    <p className="font-medium">
                                        {loading
                                            ? "Calculating..."
                                            : result
                                                ? `$${result.subtotal.toFixed(2)}`
                                                : "—"}
                                    </p>
                                </div>

                                <div className="flex justify-between">
                                    <p className="text-sm text-zinc-500">Tax (10%)</p>
                                    <p className="font-medium">
                                        {loading
                                            ? "Calculating..."
                                            : result
                                                ? `$${result.tax.toFixed(2)}`
                                                : "—"}
                                    </p>
                                </div>

                                <div className="flex justify-between border-t border-zinc-200 pt-4">
                                    <p className="font-semibold">Total Price</p>
                                    <p className="text-2xl font-semibold">
                                        {loading
                                            ? "Calculating..."
                                            : result
                                                ? `$${result.totalPrice.toFixed(2)}`
                                                : "—"}
                                    </p>
                                </div>
                            </div>

                            {!result && !loading && !calculationError && (
                                <p className="mt-3 text-xs text-zinc-400">
                                    Enter dimensions and select a material to see the calculated price.
                                </p>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}
