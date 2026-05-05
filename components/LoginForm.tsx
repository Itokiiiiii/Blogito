"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password }),
            headers: { "Content-Type": "application/json" },
        });

        if (res.ok) {
            //router.push("/");
            //router.refresh();
            window.location.reload();
        } else {
            setError("Acceso denegado: Credenciales incorrectas.");
        }
    };

    return (
        <form onSubmit={handleLogin} className="space-y-4 bg-zinc-900 p-8 rounded-xl border border-zinc-800">
            <h2 className="text-2xl font-bold text-amber-400 mb-4">Acceso Reservado</h2>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <input
                type="email"
                placeholder="Correo electrónico"
                className="w-full bg-zinc-950 border border-zinc-800 p-3 rounded text-white"
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Contraseña"
                className="w-full bg-zinc-950 border border-zinc-800 p-3 rounded text-white"
                onChange={(e) => setPassword(e.target.value)}
            />
            <button className="w-full bg-amber-500 text-black font-bold p-3 rounded hover:bg-amber-600">
                DESBLOQUEAR ARCHIVOS
            </button>
        </form>
    );
}
