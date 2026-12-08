
export default function Page() {
    const inputClass =
        "mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100";

    const labelClass = "text-sm font-medium text-zinc-700";

    return (
        <main className="min-h-screen bg-zinc-50 text-zinc-900">
            <header className="border-b border-zinc-200 bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <div>
                        <h1 className="text-lg font-semibold">
                            West Mobile Sheetmetal & Louver
                        </h1>
                        <p className="text-xs text-zinc-500">Shop Quoting</p>
                    </div>

                    <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-700">
                        New Quote
                    </span>
                </div>
            </header>

            <div className="mx-auto max-w-6xl px-6 py-10">
                <div className="mb-8">
                    <h2 className="text-2xl font-semibold tracking-tight">Create a Quote</h2>
                    <p className="mt-1 text-sm text-zinc-500">
                        Enter the product details and pricing information.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                    <section className="rounded-lg border border-zinc-200 bg-white p-6">
                        <h3 className="text-base font-semibold">Product Details</h3>
                        <p className="mt-1 text-sm text-zinc-500">
                            Sidewall Flashing
                        </p>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className={labelClass}>Developed Width (inches)</label>
                                <input
                                    className={inputClass}
                                    type="number"
                                    min="0"
                                    step="0.25"
                                    placeholder="Example: 6"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Piece Length (feet)</label>
                                <input
                                    className={inputClass}
                                    type="number"
                                    min="0"
                                    step="0.25"
                                    placeholder="Example: 10"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Quantity</label>
                                <input
                                    className={inputClass}
                                    type="number"
                                    min="1"
                                    step="1"
                                    placeholder="Example: 20"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Material</label>
                                <input
                                    className={inputClass}
                                    type="text"
                                    placeholder="Example: Galvanized"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Gauge</label>
                                <input
                                    className={inputClass}
                                    type="number"
                                    placeholder="Example: 26"
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Color</label>
                                <input
                                    className={inputClass}
                                    type="text"
                                    placeholder="Example: White"
                                />
                            </div>
                        </div>

                        <div className="my-7 border-t border-zinc-200" />

                        <h3 className="text-base font-semibold">Pricing</h3>

                        <div className="mt-5 max-w-sm">
                            <label className={labelClass}>Price per Foot ($)</label>
                            <input
                                className={inputClass}
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="Example: 3.50"
                            />
                        </div>

                        <button
                            type="button"
                            className="mt-8 w-full rounded-md bg-cyan-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-cyan-800 sm:w-auto"
                        >
                            Calculate Quote
                        </button>
                    </section>

                    <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-6">
                        <h3 className="text-base font-semibold">Quote Summary</h3>
                        <p className="mt-1 text-sm text-zinc-500">
                            Your calculated quote will appear here.
                        </p>

                        <div className="mt-6 space-y-4 border-t border-zinc-200 pt-5">
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Product</span>
                                <span className="font-medium">Sidewall Flashing</span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Quantity</span>
                                <span className="font-medium">—</span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Total Length</span>
                                <span className="font-medium">—</span>
                            </div>

                            <div className="border-t border-zinc-200 pt-5">
                                <p className="text-sm text-zinc-500">Estimated Total</p>
                                <p className="mt-1 text-3xl font-semibold">$0.00</p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}
