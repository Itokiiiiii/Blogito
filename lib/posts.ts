// lib/posts.js
import clientPromise from "./mongodb"; // Tu configuración de Mongo

export async function getPostsData() {
  const client = await clientPromise;
  const db = client.db("tu_base_de_datos");
  const posts = await db.collection("posts").find({}).toArray();
  
  // Importante: MongoDB devuelve objetos con _id. 
  // Next.js necesita que sean serializables (strings).
  return JSON.parse(JSON.stringify(posts));
}