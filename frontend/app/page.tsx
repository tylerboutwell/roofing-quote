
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

                <div className="mt-10 max-w-sm rounded-lg border border-zinc-200 bg-white p-6">
                    <h3 className="text-lg font-semibold">Sidewall Flashing</h3>
                    <p className="mt-2 text-sm text-zinc-500">
                        Create a quote for custom sidewall flashing.
                    </p>

                    <Link
                        href="/quotes/sidewall"
                        className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-cyan-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-cyan-800"
                    >
                        Create Quote
                    </Link>
                </div>
            </div>
        </main>
    );
}
