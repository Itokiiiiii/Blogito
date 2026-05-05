import PostList from "@/components/PostList";
import NewPost from "@/components/NewPost";
import LoginForm from "@/components/LoginForm";
import Link from "next/link";
import { cookies } from "next/headers";

export default async function Home() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.has("auth_token");

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 font-sans">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-block mb-4 px-4 py-1 bg-red-500/10 border border-red-500/30 rounded text-red-500 text-xs tracking-[0.2em] font-bold uppercase">
              Acceso Restringido
            </div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tighter">SISTEMA CENTRAL</h1>
            <p className="text-zinc-500">Identifíquese para acceder a los archivos de investigación.</p>
          </div>
          <LoginForm />
        </div>
      </main>
    );
  }

  const res = await fetch("http://localhost:3000/api/post", {
    cache: "no-store",
  });
  
  const allPosts = await res.json();
  
  // Ordenar por los más recientes (Timestamp)
  const posts = Array.isArray(allPosts)
    ? allPosts.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    : [];

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex items-center justify-center overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(at_center,#4f4f4f_0%,transparent_70%)] opacity-40"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="inline-block mb-4 px-6 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-sm tracking-widest uppercase">
            Agente Autorizado
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tighter">
            La verdad<br />hoy revelada.
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
            Base de datos de investigaciones sobre conspiraciones y fenómenos inexplicables.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="#posts" className="inline-block bg-amber-500 hover:bg-amber-600 text-black font-semibold px-10 py-4 rounded-xl transition-colors">
              EXPLORAR ARCHIVOS
            </Link>
            <Link href="#nuevo-post" className="inline-block bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-white font-semibold px-10 py-4 rounded-xl transition-colors">
              NUEVO REPORTE
            </Link>
          </div>
        </div>
      </div>

      {/* Sección: Terminal de Cifrado (Crear Post) */}
      <div id="nuevo-post" className="max-w-7xl mx-auto px-6 py-20 border-b border-zinc-900">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Terminal de Cifrado</h2>
          <p className="text-zinc-500">Añada un nuevo hallazgo a la base de datos central.</p>
        </div>
        <NewPost />
      </div>

      {/* Sección: Lista de Posts */}
      <div id="posts" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-4xl font-bold tracking-tight">Últimos Reportes</h2>
          <Link href="/api/auth/logout" className="text-zinc-500 hover:text-red-400 transition-colors text-sm uppercase tracking-widest">
            Desconectar terminal
          </Link>
        </div>
        <PostList posts={posts} />
      </div>
    </main>
  );
}
