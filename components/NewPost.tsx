"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewPost() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        category: "Misterios",
        content: "",
        image: "/assets/img1.jpg", // Imagen por defecto
        readTime: 5,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/post", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                // Si sale bien, refrescamos y volvemos al inicio
                router.push("/");
                router.refresh();
            }
        } catch (error) {
            console.error("Error creando el post:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="max-w-2xl mx-auto bg-zinc-900 border border-zinc-800 p-8 rounded-2xl">
            <h2 className="text-3xl font-bold text-amber-400 mb-6 tracking-tighter">Registrar Nuevo Hallazgo</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Título del Reporte</label>
                    <input
                        required
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                        placeholder="Ej. El incidente de Roswell..."
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-2">Slug (URL)</label>
                        <input
                            required
                            name="slug"
                            value={formData.slug}
                            onChange={handleChange}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                            placeholder="incidente-roswell"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-2">Categoría</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                        >
                            <option value="Conspiraciones">Conspiraciones</option>
                            <option value="Criptidos">Criptidos</option>
                            <option value="Ovnis">Ovnis</option>
                            <option value="Gobierno">Gobierno</option>
                            <option value="Misterios">Misterios</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Evidencia (Contenido)</label>
                    <textarea
                        required
                        name="content"
                        rows={5}
                        value={formData.content}
                        onChange={handleChange}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
                        placeholder="Describe los detalles de la investigación..."
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-700 text-black font-bold py-4 rounded-xl transition-all shadow-lg shadow-amber-500/10"
                >
                    {loading ? "CIFRANDO Y SUBIENDO..." : "PUBLICAR ARCHIVO"}
                </button>
            </form>
        </div>
    );
}
