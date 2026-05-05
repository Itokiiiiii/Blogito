// ✅ ESTO FUNCIONA EN EL BUILD
import PostList from "@/components/PostList";
import clientPromise from "@/lib/mongodb"; // Ajusta la ruta a tu archivo de mongo
import Link from "next/link";

async function getPosts() {
  const client = await clientPromise;
  const db = client.db("blog_mongodb");
  const posts = await db.collection("posts").find({}).toArray();
  
  // Importante: Convierte los datos a JSON plano (para evitar errores de _id de Mongo)
  return JSON.parse(JSON.stringify(posts));
}

export default async function SSGPage() {
  const posts = await getPosts(); // Llamada directa, no hay HTTP involucrado
  
  return (
        <main>
            <h1>SSG - no-store</h1>
            <PostList posts={posts} />
            <Link href="/">Volver</Link>
        </main>
  );
}