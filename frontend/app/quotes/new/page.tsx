'use client';

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FlashingCalculator, {
    type QuoteItem,
} from "@/components/quotes/FlashingCalculator";

export default function NewQuotePage() {
    const [customerName, setCustomerName] = useState("");
    const [customerContact, setCustomerContact] = useState("");

    const [items, setItems] = useState<QuoteItem[]>([]);
    const [activeProduct, setActiveProduct] = useState<string | null>(null);

    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState("");

    const router = useRouter();

    function removeItem(id: string) {
        setItems(previous => previous.filter(item => item.id !== id));
    }

    function addItem(item: QuoteItem) {
        setItems(previous => [...previous, item]);
        setActiveProduct(null);
    }

    async function saveQuote() {
        if (items.length === 0) return;

        setIsSaving(true);
        setSaveError("");

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5077"}/quotes`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        customerName,
                        customerContact,
                        items: items.map(item => ({
                            productName: item.productName,
                            description: item.description,
                            materialId: item.materialId,
                            developedWidth: item.developedWidth,
                            pieceLength: item.pieceLength,
                            quantity: item.quantity,
                        })),
                    }),
                }
            );

            if (!response.ok) {
                throw new Error("Unable to save quote. Please try again.");
            }

            const savedQuote = await response.json();

            // Clear the form
            setCustomerName("");
            setCustomerContact("");
            setItems([]);
            setActiveProduct(null);

            // Navigate to the saved quote
            router.push(`/quotes/${savedQuote.id}`);

        } catch (error) {
            setSaveError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setIsSaving(false);
        }
    }

    const inputClass =
        "mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100";

    const labelClass = "text-sm font-medium text-zinc-700";

    return (
        <main className="min-h-screen bg-zinc-50 text-zinc-900">

            {/* Header */}
            <header className="border-b border-zinc-200 bg-white">
                <div className="mx-auto max-w-6xl px-6 py-4">
                    <h1 className="text-lg font-semibold">
                        West Mobile Sheetmetal & Louver
                    </h1>
                    <p className="text-xs text-zinc-500">Shop Quoting</p>
                </div>
            </header>

            <div className="mx-auto max-w-6xl px-6 py-4">

                {/* Back Link */}
                <Link
                    href="/"
                    className="mb-6 inline-block text-sm text-zinc-500 hover:text-zinc-900"
                >
                    ← Home
                </Link>

                {/* Page Heading */}
                <h2 className="text-2xl font-semibold">Create Quote</h2>
                <p className="mt-1 text-sm text-zinc-500">
                    Add products and calculate your quote.
                </p>

                {/* Main Content */}
                <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">

                    {/* Left Column */}
                    <div className="space-y-6">

                        {/* Customer Information */}
                        <section className="rounded-lg border border-zinc-200 bg-white p-6">
                            <h3 className="font-semibold">
                                Customer Information
                                <span className="ml-2 text-sm font-normal text-zinc-400">
                                    (Optional)
                                </span>
                            </h3>

                            <div className="mt-5 grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className={labelClass}>
                                        Customer / Company
                                    </label>
                                    <input
                                        className={inputClass}
                                        value={customerName}
                                        onChange={e =>
                                            setCustomerName(e.target.value)
                                        }
                                        placeholder="Customer name"
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Phone or Email
                                    </label>
                                    <input
                                        className={inputClass}
                                        value={customerContact}
                                        onChange={e =>
                                            setCustomerContact(e.target.value)
                                        }
                                        placeholder="Contact information"
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Quote Items */}
                        <section className="rounded-lg border border-zinc-200 bg-white p-6">
                            <div className="mb-5 flex items-center justify-between">
                                <h3 className="font-semibold">
                                    Quote Items
                                </h3>

                                <span className="text-sm text-zinc-500">
                                    {items.length}{" "}
                                    {items.length === 1 ? "item" : "items"}
                                </span>
                            </div>

                            {/* Existing Items */}
                            {items.length === 0 ? (
                                <div className="rounded-lg border border-dashed border-zinc-200 p-8 text-center">
                                    <p className="text-sm text-zinc-500">
                                        No products added yet.
                                    </p>
                                    <p className="mt-1 text-xs text-zinc-400">
                                        Add a product to get started.
                                    </p>
                                </div>
                            ) : (
                                <div className="divide-y divide-zinc-200">
                                    {items.map(item => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between gap-4 py-4"
                                        >
                                            <div>
                                                <h4 className="font-medium">
                                                    {item.description} {item.productName} (
                                                    {item.developedWidth}" x {item.pieceLength}'
                                                    )
                                                </h4>

                                                <p className="mt-1 text-sm text-zinc-500">
                                                    Quantity: {item.quantity}
                                                </p>
                                            </div>

                                            <div className="shrink-0 text-right">
                                                <p className="font-semibold">
                                                    ${item.totalPrice.toFixed(2)}
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeItem(item.id)
                                                    }
                                                    className="mt-1 text-sm text-red-600 hover:underline"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Add Product */}
                            <div className="mt-5">
                                {!activeProduct ? (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveProduct("flashing")
                                        }
                                        className="w-full rounded-md border-2 border-dashed border-zinc-300 py-4 text-sm font-medium text-zinc-600 transition hover:border-cyan-600 hover:text-cyan-700"
                                    >
                                        + Add Product
                                    </button>
                                ) : activeProduct === "flashing" ? (
                                    <FlashingCalculator
                                        onAdd={addItem}
                                        onCancel={() =>
                                            setActiveProduct(null)
                                        }
                                    />
                                ) : null}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Quote Summary */}
                    <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-6">
                        <h3 className="font-semibold">Quote Summary</h3>

                        <div className="mt-6 border-t border-zinc-200 pt-5">

                            {/* Customer */}
                            <p className="text-sm text-zinc-500">
                                Customer
                            </p>
                            <p className="font-medium">
                                {customerName || "—"}
                            </p>

                            {/* Contact */}
                            <div className="mt-5">
                                <p className="text-sm text-zinc-500">
                                    Contact
                                </p>
                                <p className="font-medium">
                                    {customerContact || "—"}
                                </p>
                            </div>

                            {/* Products */}
                            <div className="mt-5">
                                <p className="text-sm text-zinc-500">
                                    Products
                                </p>
                                <p className="font-medium">
                                    {items.length}
                                </p>
                            </div>

                            {/* Item Estimates */}
                            {items.length > 0 && (
                                <div className="mt-5 space-y-3 border-t border-zinc-200 pt-5">
                                    {items.map(item => (
                                        <div
                                            key={item.id}
                                            className="flex justify-between gap-3 text-sm"
                                        >
                                            <span className="text-zinc-600">
                                                {item.productName}
                                            </span>
                                            <span className="font-medium">
                                                ${item.totalPrice.toFixed(2)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Pricing Information */}
                            <div className="mt-6 border-t border-zinc-200 pt-5">
                                <p className="font-semibold">
                                    Quote Totals
                                </p>

                                <p className="mt-2 text-sm text-zinc-500">
                                    Price will be calculated based on the items added to the quote.
                                </p>
                            </div>

                            {/* Save Error */}
                            {saveError && (
                                <p className="mt-4 text-sm text-red-600">
                                    {saveError}
                                </p>
                            )}

                            {/* Save Button */}
                            <button
                                type="button"
                                onClick={saveQuote}
                                disabled={items.length === 0 || isSaving}
                                className="mt-6 w-full rounded-md bg-cyan-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isSaving ? "Saving Quote..." : "Save Quote"}
                            </button>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}