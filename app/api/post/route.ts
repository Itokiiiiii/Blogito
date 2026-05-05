import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db('blog_mongodb');
        const postsCollection = db.collection('posts');

        const posts = await postsCollection.find().toArray();

        return NextResponse.json(posts);

    } catch (error) {
        console.error('Error en la API Route:', error);
        return NextResponse.json(
            { error: 'Error al conectar con la base de datos' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, slug, category, content, image, readTime } = body;

        const client = await clientPromise;
        const db = client.db('blog_mongodb');
        const postsCollection = db.collection('posts');

        // Generar un ID numérico simple (buscamos el más alto y sumamos 1)
        const lastPost = await postsCollection.find().sort({ id: -1 }).limit(1).toArray();
        const newId = lastPost.length > 0 ? lastPost[0].id + 1 : 1;

        // Estructurar el nuevo documento
        const newPost = {
            id: newId,
            title,
            slug,
            category,
            content,
            image: image || "/assets/img1.jpg",
            readTime: Number(readTime),
            timestamp: new Date().toISOString(),
            random: Math.random(),
        };

        // Insertar en MongoDB
        const result = await postsCollection.insertOne(newPost);

        console.log("Nuevo post archivado con ID:", newId);

        return NextResponse.json({
            message: "Post creado con éxito",
            postId: result.insertedId
        }, { status: 201 });

    } catch (error) {
        console.error('Error en POST /api/post:', error);
        return NextResponse.json({ error: 'Error al guardar el post' }, { status: 500 });
    }
}