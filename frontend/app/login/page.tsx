"use client";

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { API_URL } from "@/lib/api";

function LoginForm() {
    const searchParams = useSearchParams();
    const router = useRouter();

    // Only allow paths within this site
    const raw = searchParams.get("returnUrl") ?? "/";
    const returnUrl = /^\/(?![\/\\])/.test(raw) ? raw : "/";

    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                `${API_URL}/auth/login`,
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ password }),
                }
            );

            if (!response.ok) {
                setError(
                    response.status === 401
                        ? "Incorrect password."
                        : "Unable to log in. Please try again."
                );
                return;
            }

            const authCheck = await fetch(`${API_URL}/auth/me`, {
                method: "GET",
                credentials: "include",
                cache: "no-store",
            });

            if (!authCheck.ok) {
                setError(
                    `Password accepted, but login session failed (${authCheck.status}).`
                );
                return;
            }

            window.location.replace(returnUrl);
        } catch {
            setError("Unable to connect to the server.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
            <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">

                <div className="mb-8 text-center">
                    <h1 className="text-xl font-semibold">
                        West Mobile Sheetmetal & Louver
                    </h1>
                    <p className="mt-2 text-sm text-zinc-500">
                        Shop Quoting
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <label className="block text-sm font-medium text-zinc-700">
                        Company Password
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoFocus
                        className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-3 outline-none focus:border-cyan-700 focus:ring-1 focus:ring-cyan-700"
                        placeholder="Enter company password"
                    />

                    {error && (
                        <p className="mt-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-6 w-full rounded-md bg-cyan-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-cyan-800 disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Sign In"}
                    </button>
                </form>

                <p className="mt-6 text-center text-xs text-zinc-400">
                    Authorized company use only.
                </p>
            </div>
        </main>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<main className="min-h-screen bg-zinc-50" />}>
            <LoginForm />
        </Suspense>
    );
}