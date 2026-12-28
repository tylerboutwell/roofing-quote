'use client';

import { Suspense, useEffect, useState, useRef } from "react";
import Link from "next/link";
import { API_URL, apiFetch } from "@/lib/api";
import { useParams } from "next/navigation";
import { toBlob } from "html-to-image";


type QuoteItem = {
    id: number;
    productName: string;
    description?: string;
    developedWidth: number;
    pieceLength: number;
    quantity: number;
    materialId: number;
    totalPrice: number;
};

type Quote = {
    id: number;
    customerName: string;
    customerContact?: string;
    createdAt: string;
    subtotal: number;
    tax: number;
    totalPrice: number;
    items: QuoteItem[];
};
export default function QuoteDetailsPage() {
    return (
        <Suspense fallback={
            <main className="min-h-screen bg-zinc-50 p-10 text-center text-zinc-500">
                Loading quote...
            </main>
        }>
            <QuoteDetailsContent />
        </Suspense>
    );
}

function QuoteDetailsContent() {
    const { id } = useParams<{ id: string }>();

    const [quote, setQuote] = useState<Quote | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchQuote() {
            try {
                const response = await apiFetch(`${API_URL}/quotes/${id}`);

                if (!response.ok) {
                    throw new Error(
                        response.status === 404
                            ? "Quote not found."
                            : "Failed to load quote."
                    );
                }

                const data: Quote = await response.json();
                setQuote(data);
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

        fetchQuote();
    }, [id]);

    const formatCurrency = (amount: number) =>
        amount.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
        });


    const quoteRef = useRef<HTMLDivElement>(null);

    async function shareQuote() {
        if (!quoteRef.current || !quote) return;

        try {
            const blob = await toBlob(quoteRef.current, {
                backgroundColor: "#ffffff",
                pixelRatio: 2,
            });
            if (!blob) throw new Error("No image created.");

            const file = new File([blob], `quote-${quote.id}.png`, {
                type: "image/png",
            });

            if (navigator.canShare?.({ files: [file] })) {
                try {
                    await navigator.share({ files: [file], title: `Quote #${quote.id}` });
                    return;
                } catch (err) {
                    // User closed the share sheet
                    if (err instanceof Error && err.name === "AbortError") return;
                }
            }

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = file.name;
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch {
            alert("Unable to create the quote image.");
        }
    }

    if (loading) {
        return (
            <main className="min-h-screen bg-zinc-50 p-10 text-center text-zinc-500">
                Loading quote...
            </main>
        );
    }

    if (error || !quote) {
        return (
            <main className="min-h-screen bg-zinc-50 p-10 text-center">
                <p className="text-red-600">
                    {error || "Quote not found."}
                </p>
                <Link href="/quotes" className="mt-4 inline-block text-cyan-700">
                    Back to Quotes
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-zinc-50 text-zinc-900">
            <header className="border-b border-zinc-200 bg-white px-6 py-5 print:hidden">
                <div className="mx-auto max-w-5xl">
                    <Link href="/" className="text-lg font-semibold">
                        West Mobile Sheetmetal & Louver
                    </Link>
                    <p className="text-sm text-zinc-500">Shop Quoting</p>
                </div>
            </header>

            <div className="mx-auto max-w-5xl px-6 py-4">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
                    <Link href="/quotes" className="text-sm text-cyan-700 hover:text-cyan-900">
                        ← Back to Quotes
                    </Link>

                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={shareQuote}
                            className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
                        >
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 16V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
                            </svg>
                            Share
                        </button>

                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex h-10 items-center gap-2 rounded-lg bg-cyan-700 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-cyan-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
                        >
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z" />
                            </svg>
                            Print
                        </button>
                    </div>
                </div>

                <div className="rounded-lg border border-zinc-200 bg-white p-8 shadow-sm print:border-0 print:shadow-none" ref={quoteRef}>
                    {/* Quote Header */}
                    <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-6 sm:flex-row">
                        <div>
                            <h1 className="text-2xl font-bold">
                                West Mobile Sheetmetal & Louver
                            </h1>
                            <p className="mt-2 text-sm text-zinc-500">
                                Customer Quote
                            </p>
                        </div>

                        <div className="sm:text-right">
                            <h2 className="text-xl font-semibold">
                                Quote #{quote.id}
                            </h2>
                            <p className="mt-1 text-sm text-zinc-500">
                                {new Date(quote.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    </div>

                    {/* Customer Information */}
                    <div className="border-b border-zinc-200 py-6">
                        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                            Customer Information
                        </h3>

                        <p className="font-medium">
                            {quote.customerName}
                        </p>

                        {quote.customerContact && (
                            <p className="mt-1 text-sm text-zinc-500">
                                {quote.customerContact}
                            </p>
                        )}
                    </div>

                    {/* Quote Items */}
                    <div className="py-6">
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                            Quote Items
                        </h3>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500">
                                    <tr>
                                        <th className="px-3 py-3">Product</th>
                                        <th className="px-3 py-3">Dimensions</th>
                                        <th className="px-3 py-3">Qty</th>
                                        <th className="px-3 py-3">Total</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-zinc-200">
                                    {quote.items.map((item) => (
                                        <tr key={item.id}>
                                            <td className="px-3 py-4">
                                                <p className="font-medium">
                                                    {item.productName}
                                                </p>
                                                {item.description && (
                                                    <p className="mt-1 text-xs text-zinc-500">
                                                        {item.description}
                                                    </p>
                                                )}
                                            </td>

                                            <td className="px-3 py-4 text-zinc-600">
                                                <p>
                                                    {item.developedWidth}" wide
                                                </p>
                                                <p>
                                                    {item.pieceLength} ft long
                                                </p>
                                            </td>

                                            <td className="px-3 py-4">
                                                {item.quantity}
                                            </td>

                                            <td className="px-3 py-4 font-medium">
                                                {formatCurrency(item.totalPrice)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Quote Totals */}
                    <div className="flex justify-end border-t border-zinc-200 pt-6">
                        <div className="w-full space-y-3 sm:w-64">
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Subtotal</span>
                                <span>{formatCurrency(quote.subtotal)}</span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Tax (10%)</span>
                                <span>{formatCurrency(quote.tax)}</span>
                            </div>

                            <div className="flex justify-between border-t border-zinc-200 pt-4 text-lg font-bold">
                                <span>Total</span>
                                <span>{formatCurrency(quote.totalPrice)}</span>
                            </div>
                        </div>
                    </div>

                    <p className="mt-10 border-t border-zinc-200 pt-5 text-center text-xs text-zinc-400">
                        Thank you for your business!
                    </p>
                </div>
            </div>
        </main>
    );
}
