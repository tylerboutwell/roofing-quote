
import Link from "next/link";

export default function Home() {
    return (
        <main className="min-h-screen bg-zinc-50 text-zinc-900">
            <header className="border-b border-zinc-200 bg-white px-6 py-5">
                <div className="mx-auto max-w-6xl">
                    <h1 className="text-lg font-semibold">
                        West Mobile Sheetmetal & Louver
                    </h1>
                    <p className="text-sm text-zinc-500">Shop Quoting</p>
                </div>
            </header>

            <div className="mx-auto flex max-w-6xl flex-col px-6 py-16">
                <h2 className="text-3xl font-semibold tracking-tight">
                    Welcome
                </h2>
                <p className="mt-2 text-zinc-500">
                    Select a product to get started with a new quote.
                </p>

                <div className="mt-10 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-lg border border-zinc-200 bg-white p-6">
                        <h3 className="text-lg font-semibold">Create a Quote</h3>
                        <p className="mt-2 text-sm text-zinc-500">
                            Create a new quote for sheet metal products.
                        </p>

                        <Link
                            href="/quotes/flashing"
                            className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-cyan-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-cyan-800"
                        >
                            Create Quote
                        </Link>
                    </div>

                    <div className="rounded-lg border border-zinc-200 bg-white p-6">
                        <h3 className="text-lg font-semibold">Manage Materials</h3>
                        <p className="mt-2 text-sm text-zinc-500">
                            Add materials and update sheet prices, gauges, and colors.
                        </p>

                        <Link
                            href="/materials"
                            className="mt-6 inline-flex w-full items-center justify-center rounded-md border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                        >
                            Manage Materials
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
