'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_URL, apiFetch } from "@/lib/api";

type Quote = {
    id: number;
    customerName: string;
    createdAt: string;
    totalPrice: number;
};

export default function QuotesPage() {
    const [quotes, setQuotes] = useState<Quote[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchQuotes() {
            try {
                const response = await apiFetch(`${API_URL}/quotes`);

                if (!response.ok) {
                    throw new Error("Failed to load quotes.");
                }

                const data: Quote[] = await response.json();
                setQuotes(data);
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

        fetchQuotes();
    }, []);

    const filteredQuotes = quotes.filter((quote) =>
        `${quote.id} ${quote.customerName}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    function formatDate(date: string) {
        return new Date(date).toLocaleDateString();
    }

    function formatCurrency(amount: number) {
        return amount.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
        });
    }

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this quote?")) {
            return;
        }

        try {
            const response = await apiFetch(`${API_URL}/quotes/${id}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Failed to delete quote");
            }

            // Remove the deleted quote from the UI
            setQuotes(prev => prev.filter(quote => quote.id !== id));

        } catch (error) {
            console.error(error);
            alert("Unable to delete quote.");
        }
    };

    return (
        <main className="min-h-screen bg-zinc-50 text-zinc-900">
            <header className="border-b border-zinc-200 bg-white px-6 py-5">
                <div className="mx-auto max-w-6xl">
                    <Link href="/" className="text-lg font-semibold">
                        West Mobile Sheetmetal & Louver
                    </Link>
                    <p className="text-sm text-zinc-500">Shop Quoting</p>
                </div>
            </header>

            <div className="mx-auto max-w-6xl px-6 py-4">
                <Link
                    href="/"
                    className="mb-6 inline-block text-sm text-zinc-500 hover:text-zinc-900"
                >
                    ← Home
                </Link>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight">
                            Saved Quotes
                        </h1>
                        <p className="mt-2 text-sm text-zinc-500">
                            Browse and manage previous customer quotes.
                        </p>
                    </div>

                    <Link
                        href="/quotes/new"
                        className="inline-flex items-center justify-center rounded-md bg-cyan-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-800"
                    >
                        + Create Quote
                    </Link>
                </div>

                <div className="mt-8 rounded-lg border border-zinc-200 bg-white">
                    <div className="border-b border-zinc-200 p-5">
                        <input
                            type="text"
                            placeholder="Search by customer or quote number..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-md border border-zinc-300 px-4 py-3 text-sm outline-none transition focus:border-cyan-700 focus:ring-1 focus:ring-cyan-700"
                        />
                    </div>

                    {loading ? (
                        <div className="p-10 text-center text-sm text-zinc-500">
                            Loading quotes...
                        </div>
                    ) : error ? (
                        <div className="p-10 text-center text-sm text-red-600">
                            {error}
                        </div>
                    ) : filteredQuotes.length === 0 ? (
                        <div className="p-10 text-center">
                            <h2 className="font-medium">
                                {quotes.length === 0
                                    ? "No saved quotes yet"
                                    : "No quotes found"}
                            </h2>
                            <p className="mt-2 text-sm text-zinc-500">
                                {quotes.length === 0
                                    ? "Create your first customer quote to get started."
                                    : "Try searching for a different customer or quote number."}
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500">
                                    <tr>
                                        <th className="px-5 py-4 font-medium">
                                            Quote #
                                        </th>
                                        <th className="px-5 py-4 font-medium">
                                            Customer
                                        </th>
                                        <th className="px-5 py-4 font-medium">
                                            Date
                                        </th>
                                        <th className="px-5 py-4 font-medium">
                                            Total
                                        </th>
                                        <th className="px-5 py-4 text-right font-medium">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-zinc-200">
                                    {filteredQuotes.map((quote) => (
                                        <tr
                                            key={quote.id}
                                            className="transition hover:bg-zinc-50"
                                        >
                                            <td className="whitespace-nowrap px-5 py-4 font-medium">
                                                #{quote.id}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4">
                                                {quote.customerName || "—"}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 text-zinc-500">
                                                {formatDate(quote.createdAt)}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 font-medium">
                                                {formatCurrency(quote.totalPrice)}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 text-right">
                                                <div className="flex justify-end gap-4">
                                                    <Link
                                                        href={`/quotes/${quote.id}`}
                                                        className="font-medium text-cyan-700 hover:text-cyan-900"
                                                    >
                                                        View Quote
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(quote.id)}
                                                        className="font-medium text-red-600 hover:text-red-800"
                                                    >
                                                        Delete Quote
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <div className="mt-4 text-sm text-zinc-500">
                    Showing {filteredQuotes.length} of {quotes.length} quotes
                </div>
            </div>
        </main>
    );
}