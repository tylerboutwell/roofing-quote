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
                    What would you like to do today?
                </p>

                <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

                    {/* Create Quote */}
                    <div className="flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 hover:shadow-sm">
                        <div className="mb-4 text-cyan-700">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <path d="M14 2v6h6" />
                                <path d="M12 18v-6" />
                                <path d="M9 15h6" />
                            </svg>
                        </div>

                        <h3 className="text-lg font-semibold">
                            Create a Quote
                        </h3>
                        <p className="mt-2 mb-4 text-sm text-zinc-500">
                            Build a quote with multiple products and calculate
                            the total price for a customer.
                        </p>

                        <Link
                            href="/quotes/new"
                            className="mt-auto inline-flex w-full items-center justify-center rounded-md bg-cyan-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-cyan-800"
                        >
                            Create Quote
                        </Link>
                    </div>

                    {/* Quick Calculator */}
                    <div className="flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 hover:shadow-sm">
                        <div className="mb-4 text-cyan-700">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="4" y="2" width="16" height="20" rx="2" />
                                <path d="M8 6h8" />
                                <path d="M8 10h.01M12 10h.01M16 10h.01" />
                                <path d="M8 14h.01M12 14h.01M16 14h.01" />
                                <path d="M8 18h.01M12 18h.01M16 18h.01" />
                            </svg>
                        </div>

                        <h3 className="text-lg font-semibold">
                            Quick Flashing Calculator
                        </h3>
                        <p className="mt-2 mb-4 text-sm text-zinc-500">
                            Quickly calculate the price of flashing without
                            creating a full customer quote.
                        </p>

                        <Link
                            href="/quotes/flashing"
                            className="mt-auto inline-flex w-full items-center justify-center rounded-md border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                        >
                            Open Calculator
                        </Link>
                    </div>

                    {/* Manage Materials */}
                    <div className="flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 hover:shadow-sm">
                        <div className="mb-4 text-cyan-700">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                                <path d="m3 12 9 5 9-5" />
                                <path d="m3 16 9 5 9-5" />
                            </svg>
                        </div>

                        <h3 className="text-lg font-semibold">
                            Manage Materials
                        </h3>
                        <p className="mt-2 mb-4 text-sm text-zinc-500">
                            Add materials and update sheet prices, gauges,
                            and colors.
                        </p>

                        <Link
                            href="/materials"
                            className="mt-auto inline-flex w-full items-center justify-center rounded-md border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                        >
                            Manage Materials
                        </Link>
                    </div>

                    {/* View Saved Quotes */}
                    <div className="flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 hover:shadow-sm">
                        <div className="mb-4 text-cyan-700">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M8 2h8l4 4v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" />
                                <path d="M16 2v5h5" />
                                <path d="M8 12h8M8 16h8" />
                            </svg>
                        </div>

                        <h3 className="text-lg font-semibold">
                            View Saved Quotes
                        </h3>
                        <p className="mt-2 mb-4 text-sm text-zinc-500">
                            Browse previous customer quotes, review pricing,
                            and access quote details.
                        </p>

                        <Link
                            href="/quotes"
                            className="mt-auto inline-flex w-full items-center justify-center rounded-md border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                        >
                            View Quotes
                        </Link>
                    </div>

                </div>
            </div>
        </main>
    );
}
