'use client';

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/api";

type Material = {
    id: number;
    name: string;
    gauge: string;
    color: string;
    sheetCost: number;
};

type MaterialForm = {
    name: string;
    gauge: string;
    color: string;
    sheetCost: string;
};

const emptyForm: MaterialForm = {
    name: "",
    gauge: "26",
    color: "",
    sheetCost: "",
};

const inputClass =
    "mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100";

const labelClass = "text-sm font-medium text-zinc-700";

// Values below 1 are thickness in inches, not a gauge number
function formatGauge(gauge: string) {
    return Number(gauge) < 1 ? `${Number(gauge).toFixed(3)}"` : `${gauge} ga`;
}

function formatCurrency(amount: number) {
    return Number(amount).toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
    });
}

async function fetchMaterials(): Promise<Material[]> {
    if (!API_URL) {
        throw new Error("Backend URL is not configured.");
    }

    const response = await fetch(`${API_URL}/materials`, {
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(`Failed to load materials: ${response.status}`);
    }

    return response.json();
}

export default function ManageMaterials() {
    const [materials, setMaterials] = useState<Material[]>([]);
    const [form, setForm] = useState<MaterialForm>(emptyForm);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const [formError, setFormError] = useState("");
    const [formSuccess, setFormSuccess] = useState("");
    const [listError, setListError] = useState("");
    const [listSuccess, setListSuccess] = useState("");

    const busy = saving || deletingId !== null;


    async function loadMaterials() {
        try {
            setMaterials(await fetchMaterials());
            setListError("");
        } catch (err) {
            setListError(
                err instanceof Error ? err.message : "Failed to load materials."
            );
        }
    }

    useEffect(() => {
        fetchMaterials()
            .then((data) => setMaterials(data))
            .catch((err) =>
                setListError(
                    err instanceof Error ? err.message : "Failed to load materials."
                )
            )
            .finally(() => setLoading(false));
    }, []);
    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    function clearMessages() {
        setFormError("");
        setFormSuccess("");
        setListSuccess("");
    }

    function resetForm() {
        setForm(emptyForm);
        setEditingId(null);
        clearMessages();
    }

    function handleEdit(material: Material) {
        clearMessages();
        setEditingId(material.id);
        setForm({
            name: material.name,
            gauge: String(material.gauge),
            color: material.color,
            sheetCost: String(material.sheetCost),
        });
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        clearMessages();

        const payload = {
            name: form.name.trim(),
            gauge: form.gauge,
            color: form.color.trim(),
            sheetCost: Number(form.sheetCost),
        };

        if (!payload.name || !payload.color) {
            setFormError("Material and color can't be blank.");
            return;
        }

        setSaving(true);

        try {
            if (!API_URL) {
                throw new Error("Backend URL is not configured.");
            }

            const url = editingId !== null
                ? `${API_URL}/materials/${editingId}`
                : `${API_URL}/materials`;

            const response = await fetch(url, {
                method: editingId !== null ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
                credentials: "include",
            });

            if (!response.ok) {
                throw new Error(`Failed to save material: ${response.status}`);
            }

            setForm(emptyForm);
            setEditingId(null);
            setFormSuccess(
                editingId !== null
                    ? "Material updated."
                    : "Material added."
            );

            await loadMaterials();
        } catch (err) {
            setFormError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id: number) {
        if (!window.confirm("Are you sure you want to delete this material?")) {
            return;
        }

        clearMessages();
        setListError("");
        setDeletingId(id);

        try {
            if (!API_URL) {
                throw new Error("Backend URL is not configured.");
            }

            const response = await fetch(`${API_URL}/materials/${id}`, {
                method: "DELETE",
                credentials: "include",
            });

            if (!response.ok) {
                throw new Error(`Failed to delete material: ${response.status}`);
            }

            setMaterials((prev) => prev.filter((m) => m.id !== id));

            if (editingId === id) {
                resetForm();
            }

            setListSuccess("Material deleted.");
        } catch (err) {
            setListError(
                err instanceof Error ? err.message : "Failed to delete material."
            );
        } finally {
            setDeletingId(null);
        }
    }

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
                <h1 className="text-3xl font-semibold tracking-tight">
                    Manage Materials
                </h1>
                <p className="mt-2 text-sm text-zinc-500">
                    Add and manage your shop materials and pricing.
                </p>

                <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
                    {/* Material Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="h-fit rounded-lg border border-zinc-200 bg-white p-6"
                    >
                        <h2 className="font-semibold">
                            {editingId !== null ? "Edit Material" : "Add Material"}
                        </h2>

                        <div className="mt-6 space-y-5">
                            <div>
                                <label htmlFor="name" className={labelClass}>
                                    Material
                                </label>
                                <input
                                    id="name"
                                    className={inputClass}
                                    name="name"
                                    placeholder="Aluminum"
                                    required
                                    value={form.name}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label htmlFor="gauge" className={labelClass}>
                                    Gauge / Thickness
                                </label>
                                <select
                                    id="gauge"
                                    className={inputClass}
                                    name="gauge"
                                    value={form.gauge}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="18">18 Gauge</option>
                                    <option value="20">20 Gauge</option>
                                    <option value="22">22 Gauge</option>
                                    <option value="24">24 Gauge</option>
                                    <option value="26">26 Gauge</option>
                                    <option value="28">28 Gauge</option>
                                    <option value="0.032">0.032&quot;</option>
                                    <option value="0.040">0.040&quot;</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="color" className={labelClass}>
                                    Color / Finish
                                </label>
                                <input
                                    id="color"
                                    className={inputClass}
                                    name="color"
                                    placeholder="Mill Finish, White, Bronze..."
                                    required
                                    value={form.color}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label htmlFor="sheetCost" className={labelClass}>
                                    Sheet Cost ($)
                                </label>
                                <input
                                    id="sheetCost"
                                    className={inputClass}
                                    name="sheetCost"
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    placeholder="85.00"
                                    required
                                    value={form.sheetCost}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {formError && (
                            <p role="alert" className="mt-4 text-sm text-red-600">
                                {formError}
                            </p>
                        )}

                        {formSuccess && (
                            <p role="status" className="mt-4 text-sm text-green-700">
                                {formSuccess}
                            </p>
                        )}

                        <div className="mt-7 flex flex-wrap gap-3">
                            <button
                                type="submit"
                                disabled={busy}
                                className="rounded-md bg-cyan-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-800 disabled:opacity-60"
                            >
                                {saving
                                    ? "Saving..."
                                    : editingId !== null
                                        ? "Update Material"
                                        : "Add Material"}
                            </button>

                            {editingId !== null && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    disabled={saving}
                                    className="rounded-md border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-60"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>

                    {/* Material List */}
                    <section className="h-fit rounded-lg border border-zinc-200 bg-white p-6">
                        <div className="flex items-center justify-between">
                            <h2 className="font-semibold">Available Materials</h2>
                            <span className="text-xs text-zinc-500">
                                {materials.length}{" "}
                                {materials.length === 1 ? "material" : "materials"}
                            </span>
                        </div>

                        {listError && (
                            <p role="alert" className="mt-4 text-sm text-red-600">
                                {listError}
                            </p>
                        )}

                        {listSuccess && (
                            <p role="status" className="mt-4 text-sm text-green-700">
                                {listSuccess}
                            </p>
                        )}

                        {loading ? (
                            <p className="mt-6 text-sm text-zinc-500">
                                Loading materials...
                            </p>
                        ) : materials.length === 0 ? (
                            !listError && (
                                <p className="mt-6 text-sm text-zinc-500">
                                    No materials found. Add your first material.
                                </p>
                            )
                        ) : (
                            <div className="mt-5 overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b border-zinc-200 text-xs text-zinc-500">
                                        <tr>
                                            <th className="pb-3 pr-4">Material</th>
                                            <th className="pb-3 pr-4">Gauge</th>
                                            <th className="pb-3 pr-4">Color</th>
                                            <th className="pb-3 pr-4">Sheet Cost</th>
                                            <th className="pb-3">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-zinc-100">
                                        {materials.map((material) => (
                                            <tr key={material.id}>
                                                <td className="py-4 pr-4 font-medium">
                                                    {material.name}
                                                </td>
                                                <td className="whitespace-nowrap py-4 pr-4">
                                                    {formatGauge(material.gauge)}
                                                </td>
                                                <td className="py-4 pr-4">
                                                    {material.color}
                                                </td>
                                                <td className="py-4 pr-4 tabular-nums">
                                                    {formatCurrency(material.sheetCost)}
                                                </td>
                                                <td className="py-4">
                                                    <div className="flex gap-3">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleEdit(material)}
                                                            disabled={busy}
                                                            className="font-medium text-cyan-700 hover:text-cyan-900 disabled:opacity-50"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(material.id)}
                                                            disabled={busy}
                                                            className="font-medium text-red-600 hover:text-red-800 disabled:opacity-50"
                                                        >
                                                            {deletingId === material.id
                                                                ? "Deleting..."
                                                                : "Delete"}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}