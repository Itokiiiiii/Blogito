// app/page.tsx
import PostList from "@/components/PostList";
import { getPosts } from "@/lib/getPost";
import Link from "next/link";

export default async function Home() {
  const posts = await getPosts({
    cache: "force-cache", 
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="relative h-[70vh] flex items-center justify-center overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(at_center,#4f4f4f_0%,transparent_70%)]"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="inline-block mb-4 px-6 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-sm tracking-widest">
            Archivos Ocultos.
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tighter">
            La verdad<br />hoy revelada.
          </h1>
          
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
            Investigaciones sobre conspiraciones, criptidos y fenómenos inexplicables.
          </p>

          <Link
            href="#posts"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-black font-semibold px-10 py-4 rounded-xl transition-colors"
          >
            EXPLORAR ARCHIOVS
          </Link>
        </div>
      </div>

      {/* Posts Section */}
      <div id="posts" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-4xl font-bold">Últimos Reportes</h2>
          <Link href="/ssg" className="text-amber-400 hover:text-amber-500 transition-colors">
            Ver todas las demos de cache
          </Link>
        </div>

        <PostList posts={posts} />
      </div>

    </main>
  );
}