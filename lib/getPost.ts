// lib/getPost.ts
import clientPromise from './mongodb';

export type Post = {
  id: number;
  slug: string;
  title: string;
  content: string;
  image: string;
  category: string;
  timestamp: string; // O Date
  readTime: number;
  random?: number;
};

export async function getPosts(): Promise<Post[]> {
  try {

    //await fetch("https://google.com", options);


    const client = await clientPromise;
    const db = client.db('blog_mongodb');
    
    const posts = await db.collection('posts')

      .find({})
      .sort({ timestamp: -1 }) // Ordenar por los más recientes
      .toArray();

    return posts.map(post => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      content: post.content,
      image: post.image,
      category: post.category,
      timestamp: post.timestamp,
      readTime: post.readTime,
      random: post.random
    })) as Post[];

  } catch (error) {
    console.error("Error al obtener posts de MongoDB:", error);
    return [];
  }
}

export async function getPostById(id: number): Promise<Post | null> {
  try {
    const client = await clientPromise;
    const db = client.db('blog_mongodb');
    
    // Buscamos por tu campo id numérico
    const post = await db.collection('posts').findOne({ id: id });

    if (!post) return null;

    return {
      id: post.id,
      slug: post.slug,
      title: post.title,
      content: post.content,
      image: post.image,
      category: post.category,
      timestamp: post.timestamp,
      readTime: post.readTime,
      random: post.random
    } as Post;
    
  } catch (error) {
    console.error(`Error al obtener el post ${id}:`, error);
    return null;
  }
}
