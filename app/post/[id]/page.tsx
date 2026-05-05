// app/post/[id]/page.tsx
import Link from "next/link";
import Image from "next/image";

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;


  const res = await fetch(`http://localhost:3000/api/post`, {
    next: { revalidate: 10 }  // CASO ISR
    // cache: "force-cache",   // CASO SSG
    // cache: "no-store",      // CASO SSR
  });

  const posts = await res.json();
  const post = posts.find((p: any) => p.id === Number(id));

  if (!post) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Post no encontrado</h1>
          <Link href="/" className="text-amber-400 hover:underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 pb-20">
      <div className="max-w-4xl mx-auto px-6 pt-12">
        {/* Categoría y fecha */}
        <div className="flex gap-4 text-sm mb-6">
          <span className="bg-amber-500/10 text-amber-400 px-4 py-1 rounded-full border border-amber-500/30">
            {post.category}
          </span>
          <span className="text-zinc-500">
            {new Date(post.timestamp).toLocaleDateString("es-MX", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="text-zinc-500">• {post.readTime} min de lectura</span>
        </div>

        {/* Título */}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-10">
          {post.title}
        </h1>

        {/* Imagen principal */}
        <div className="relative aspect-video w-full mb-12 rounded-2xl overflow-hidden border border-zinc-800">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Contenido */}
        <div className="prose prose-invert prose-zinc max-w-none text-lg leading-relaxed">
          <p className="text-xl text-zinc-300 mb-8">{post.content}</p>
          <div className="whitespace-pre-wrap text-zinc-300">
            {post.content}
          </div>
        </div>

        {/* Demo de caché */}
        <div className="mt-16 p-6 bg-zinc-900 border border-zinc-800 rounded-xl text-sm">
          <p className="text-amber-400 mb-2">🔍 Información de caché:</p>
          <p><strong>Random:</strong> {post.random}</p>
          <p><strong>Timestamp:</strong> {post.timestamp}</p>
        </div>

        <div className="mt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-500 transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}