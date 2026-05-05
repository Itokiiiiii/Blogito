import Link from "next/link";
import PostList from "../../components/PostList";

export default async function Page() {
    const res = await fetch("http://localhost:3000/api/post", {
        cache: "force-cache"
    });
    const posts = await res.json();

    return (
        <main>
            <h1>SSG - force-cache</h1>
            <PostList posts={posts} />
            <Link href="/">Volver</Link>
        </main>
    );
}