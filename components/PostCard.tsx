// components/PostCard.tsx
import Link from "next/link";
import Image from "next/image";
import { Post } from "@/lib/getPost";

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-56">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-black/70 text-xs px-3 py-1 rounded-full border border-amber-500/30">
          {post.category}
        </div>
      </div>

      <div className="p-5">
        <h2 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-amber-400 transition-colors">
          <Link href={`/post/${post.id}`}>{post.title}</Link>
        </h2>

        <p className="text-zinc-400 text-sm line-clamp-3 mb-4">
          {post.content}
        </p>

        <div className="flex justify-between text-xs text-zinc-500">
          <span>{new Date(post.timestamp).toLocaleDateString('es-MX')}</span>
          <span>{post.readTime} minutos de lectura</span>
        </div>
      </div>
    </div>
  );
}