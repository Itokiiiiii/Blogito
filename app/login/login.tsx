// app/login/page.tsx
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
    return (
        <main className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2 tracking-tighter">Inicio de Sesion</h1>
                    <p className="text-zinc-500">Ingrese sus credenciales de agente para continuar.</p>
                </div>
                <LoginForm />
            </div>
        </main>
    );
}
