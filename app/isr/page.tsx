import PostList from "@/components/PostList";
import clientPromise from "@/lib/mongodb";
import { getPostsData } from "@/lib/posts"; // Asegúrate de tener esta función
import Link from "next/link";

// Definimos el tiempo de revalidación (ISR) aquí
export const revalidate = 10;

async function getPosts() {
    const client = await clientPromise;
    const db = client.db("blog_mongodb");
    const posts = await db.collection("posts").find({}).toArray();

    // Importante: Convierte los datos a JSON plano (para evitar errores de _id de Mongo)
    return JSON.parse(JSON.stringify(posts));
}


export default async function ISRPage() {
    const posts = await getPosts(); // Llamada directa, no hay HTTP involucrado


    return (
        <main>
            <h1>ISR - no-store</h1>
            <PostList posts={posts} />
            <Link href="/">Volver</Link>
        </main>
    );
}