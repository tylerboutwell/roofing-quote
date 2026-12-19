'use client';

import { useEffect, useState } from "react";
import { API_URL, apiFetch } from "@/lib/api";

type Material = {
    id: number;
    name: string;
    gauge: string;
    color: string;
};

export type QuoteItem = {
    id: string;
    productName: string;
    description?: string;
    materialId: number;
    quantity: number;
    developedWidth: number;
    pieceLength: number;
    pricePerFoot: number;
    totalPrice: number;
};

type FlashingCalculatorProps = {
    onAdd: (item: QuoteItem) => void;
    onCancel: () => void;
};

type QuoteResult = {
    pricePerFoot: number;
    totalPrice: number;
};

export default function FlashingCalculator({
    onAdd,
    onCancel,
}: FlashingCalculatorProps) {
    const [materials, setMaterials] = useState<Material[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        description: "",
        developedWidth: "",
        pieceLength: "10",
        quantity: "1",
        materialId: "",
    });

    // Load materials
    useEffect(() => {
        async function getMaterials() {
            try {
                const response = await apiFetch(`${API_URL}/materials`);

                if (!response.ok) {
                    throw new Error("Unable to load materials.");
                }

                const data = await response.json();
                setMaterials(data);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to load materials."
                );
            }
        }

        getMaterials();
    }, []);

    // Handle form changes
    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    // Calculate flashing and add it to the quote
    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const payload = {
                productName: "Flashing",
                description: form.description || undefined,
                developedWidth: Number(form.developedWidth),
                pieceLength: Number(form.pieceLength),
                quantity: Number(form.quantity),
                materialId: Number(form.materialId),
            };

            const response = await apiFetch(`${API_URL}/quotes/preview`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error("Unable to calculate flashing price.");
            }

            const result: QuoteResult = await response.json();

            const newItem: QuoteItem = {
                id: crypto.randomUUID(),
                productName: "Flashing",
                description: form.description || undefined,
                materialId: Number(form.materialId),
                quantity: Number(form.quantity),
                developedWidth: Number(form.developedWidth),
                pieceLength: Number(form.pieceLength),
                pricePerFoot: result.pricePerFoot,
                totalPrice: result.totalPrice,
            };

            onAdd(newItem);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }

    const inputClass =
        "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 outline-none focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600";

    return (
        <div className="rounded-lg bg-gray-50 p-5">
            <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-semibold">
                    Flashing Calculator
                </h3>

                <button
                    type="button"
                    onClick={onCancel}
                    className="text-sm text-gray-500 hover:text-gray-800"
                >
                    Cancel
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label className="mb-1 block text-sm font-medium">
                            Description (optional)
                        </label>
                        <input
                            className={inputClass}
                            type="text"
                            name="description"
                            placeholder="e.g. Sidewall"
                            value={form.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Developed Width (inches)
                        </label>
                        <input
                            className={inputClass}
                            type="number"
                            name="developedWidth"
                            min="0.01"
                            step="any"
                            value={form.developedWidth}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Piece Length (feet)
                        </label>
                        <input
                            className={inputClass}
                            type="number"
                            name="pieceLength"
                            min="0.01"
                            step="any"
                            value={form.pieceLength}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Quantity
                        </label>
                        <input
                            className={inputClass}
                            type="number"
                            name="quantity"
                            min="1"
                            step="1"
                            value={form.quantity}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Material
                        </label>
                        <select
                            className={inputClass}
                            name="materialId"
                            value={form.materialId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Material</option>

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

                {error && (
                    <p className="mt-4 text-sm text-red-600">
                        {error}
                    </p>
                )}

                <div className="mt-5 flex gap-3">
                    <button
                        type="submit"
                        disabled={loading || materials.length === 0}
                        className="rounded-lg bg-cyan-700 px-5 py-2.5 font-medium text-white hover:bg-cyan-800 disabled:opacity-50"
                    >
                        {loading ? "Calculating..." : "Add to Quote"}
                    </button>
                </div>
            </form>
        </div>
    );
}
