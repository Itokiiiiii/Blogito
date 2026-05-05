// app/blog-ssr/page.tsx
import Link from "next/link";
import PostList from "../../components/PostList";

export default async function Page() {
    const res = await fetch("http://localhost:3000/api/post", {
        cache: "no-store"
    });
    const posts = await res.json();

    return (
        <main>
            <h1>SSR - no-store</h1>
            <PostList posts={posts} />
            <Link href="/">Volver</Link>
        </main>
    );
}