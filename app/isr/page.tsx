// app/blog-isr/page.tsx
import Link from "next/link";
import PostList from "../../components/PostList";

export default async function Page() {
    const res = await fetch("http://localhost:3000/api/post", {
        next: { revalidate: 10 }
    });
    const posts = await res.json();
    return (
        <main>
            <h1>ISR - revalidate 10s</h1>
            <PostList posts={posts} />
            <Link href="/">Volver</Link>
        </main>
    );
}