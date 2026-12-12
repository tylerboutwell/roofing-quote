
'use client';

import { useCallback, useEffect, useState } from "react";
import { API_URL } from "@/lib/api";
import Link from "next/link";

type Material = {
    id: number;
    name: string;
    gauge: number;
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

export default function ManageMaterials() {
    const [materials, setMaterials] = useState<Material[]>([]);
    const [form, setForm] = useState<MaterialForm>(emptyForm);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const inputClass =
        "mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100";

    const labelClass = "text-sm font-medium text-zinc-700";

    const loadMaterials = useCallback(async () => {
        try {
            if (!API_URL) {
                throw new Error("Backend URL is not configured.");
            }

            setLoading(true);
            setError("");

            const response = await fetch(`${API_URL}/materials`);

            if (!response.ok) {
                throw new Error(`Failed to load materials: ${response.status}`);
            }

            const data: Material[] = await response.json();
            setMaterials(data);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to load materials."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadMaterials();
    }, [loadMaterials]);

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    function handleEdit(material: Material) {
        setEditingId(material.id);

        setForm({
            name: material.name,
            gauge: String(material.gauge),
            color: material.color,
            sheetCost: String(material.sheetCost),
        });

        setError("");
        setSuccess("");
    }

    function resetForm() {
        setForm(emptyForm);
        setEditingId(null);
        setError("");
        setSuccess("");
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setSaving(true);
        setError("");
        setSuccess("");

        const payload = {
            name: form.name.trim(),
            gauge: form.gauge,
            color: form.color.trim(),
            sheetCost: Number(form.sheetCost),
        };

        try {
            if (!API_URL) {
                throw new Error("Backend URL is not configured.");
            }

            const url = editingId !== null
                ? `${API_URL}/materials/${editingId}`
                : `${API_URL}/materials`;

            const response = await fetch(url, {
                method: editingId !== null ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error(`Failed to save material: ${response.status}`);
            }

            await loadMaterials();

            setSuccess(
                editingId !== null
                    ? "Material updated successfully."
                    : "Material added successfully."
            );

            setForm(emptyForm);
            setEditingId(null);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id: number) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this material?"
        );

        if (!confirmed) return;

        setDeletingId(id);
        setError("");
        setSuccess("");

        try {
            if (!API_URL) {
                throw new Error("Backend URL is not configured.");
            }

            const response = await fetch(`${API_URL}/materials/${id}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error(`Failed to delete material: ${response.status}`);
            }

            await loadMaterials();

            if (editingId === id) {
                resetForm();
            }

            setSuccess("Material deleted successfully.");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to delete material."
            );
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <main className="min-h-screen bg-zinc-50 text-zinc-900">
            <header className="border-b border-zinc-200 bg-white">
                <div className="mx-auto max-w-6xl px-6 py-4">
                    <h1 className="text-lg font-semibold">
                        West Mobile Sheetmetal & Louver
                    </h1>
                    <p className="text-xs text-zinc-500">Shop Management</p>
                </div>
            </header>

            <div className="mx-auto max-w-6xl px-6 py-4">
                <Link
                    href="/"
                    className="mb-6 inline-block text-sm text-zinc-500 hover:text-zinc-900"
                >
                    ← Back to Home
                </Link>
                <div>
                    <h2 className="text-2xl font-semibold">Manage Materials</h2>
                    <p className="mt-1 text-sm text-zinc-500">
                        Add and manage your shop materials and pricing.
                    </p>
                </div>

                <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
                    {/* Material Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="h-fit rounded-lg border border-zinc-200 bg-white p-6"
                    >
                        <h3 className="font-semibold">
                            {editingId !== null ? "Edit Material" : "Add Material"}
                        </h3>

                        <div className="mt-6 space-y-5">
                            <div>
                                <label className={labelClass}>Material</label>
                                <input
                                    className={inputClass}
                                    name="name"
                                    placeholder="Aluminum"
                                    required
                                    value={form.name}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Gauge</label>
                                <select
                                    className={inputClass}
                                    name="gauge"
                                    value={form.gauge}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="24">24 Gauge</option>
                                    <option value="26">26 Gauge</option>
                                    <option value="28">28 Gauge</option>
                                    <option value=".032">0.032</option>
                                </select>
                            </div>

                            <div>
                                <label className={labelClass}>Color / Finish</label>
                                <input
                                    className={inputClass}
                                    name="color"
                                    placeholder="Mill Finish, White, Bronze..."
                                    required
                                    value={form.color}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Sheet Cost ($)</label>
                                <input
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

                        {error && (
                            <p className="mt-4 text-sm text-red-600">{error}</p>
                        )}

                        {success && (
                            <p className="mt-4 text-sm text-green-700">{success}</p>
                        )}

                        <div className="mt-7 flex flex-wrap gap-3">
                            <button
                                type="submit"
                                disabled={saving}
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
                                    className="rounded-md border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>

                    {/* Material List */}
                    <section className="rounded-lg border border-zinc-200 bg-white p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold">Available Materials</h3>
                            <span className="text-xs text-zinc-500">
                                {materials.length} materials
                            </span>
                        </div>

                        {loading ? (
                            <p className="mt-6 text-sm text-zinc-500">
                                Loading materials...
                            </p>
                        ) : materials.length === 0 ? (
                            <p className="mt-6 text-sm text-zinc-500">
                                No materials found. Add your first material.
                            </p>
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
                                                <td className="py-4 pr-4">
                                                    {material.gauge} ga
                                                </td>
                                                <td className="py-4 pr-4">
                                                    {material.color}
                                                </td>
                                                <td className="py-4 pr-4 tabular-nums">
                                                    ${material.sheetCost.toFixed(2)}
                                                </td>
                                                <td className="py-4">
                                                    <div className="flex gap-3">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleEdit(material)}
                                                            className="font-medium text-cyan-700 hover:text-cyan-900"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(material.id)}
                                                            disabled={deletingId === material.id}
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
