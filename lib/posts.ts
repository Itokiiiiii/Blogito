//solo tendrá un usuario de prueba
// usuario: usuario
// contraseña: 123456789

// lib/posts.ts
import { Post } from './getPost'; // tu tipo actual

// Mock actual (fácil de reemplazar)
let posts: Post[] = []; // se llena en getPosts o seed

export async function getAllPosts(options?: RequestInit): Promise<Post[]> {
  // Aquí irá Prisma / Drizzle / Supabase más adelante
  return getPosts(options); // tu función actual por ahora
}

export async function getPostById(id: number, options?: RequestInit) {
  const posts = await getAllPosts(options);
  return posts.find(p => p.id === id);
}

// Placeholder para autenticación
export async function verifyUser(username: string, password: string) {
  return username === "usuario" && password === "123456789";
}