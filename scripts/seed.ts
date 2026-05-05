// scripts/seed.js
const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

async function seed() {
    const uri = "mongodb://127.0.0.1:27017/blog_mongo";
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const db = client.db("blog_mongodb");

        // 1. LIMPIEZA TOTAL
        console.log("🧹 Limpiando base de datos...");
        await db.collection("users").deleteMany({});
        await db.collection("posts").deleteMany({});

        // 2. CREAR USUARIO ADMIN (Por si decides poner login después)
        console.log("👥 Creando usuario administrador...");
        const salt = await bcrypt.genSalt(10);
        const passHash1 = await bcrypt.hash("christian", salt);
        const passHash2 = await bcrypt.hash("emiliano", salt);
        const passHash3 = await bcrypt.hash("fatima", salt);
        

        await db.collection("users").insertMany([
            {
                username: "christian",
                email: "christian@blog.com",
                password: passHash1,
                role: "editor",
                createdAt: new Date()
            },
            {
                username: "emiliano",
                email: "emiliano@blog.com",
                password: passHash2,
                role: "editor",
                createdAt: new Date()
            },
            {
                username: "fatima",
                email: "fatima@blog.com",
                password: passHash3,
                role: "lector",
                createdAt: new Date()
            }
        ]);

        // 3. INSERTAR POSTS DE CONSPIRACIÓN
        console.log("🛸 Insertando posts de misterio...");
        const posts = [
            {
                id: 1,
                slug: "post-1",
                title: "Ovni captado en carretera",
                content: "Contenido completo del post 1. Análisis de avistamientos recientes.",
                image: "/assets/img1.jpg",
                category: "Conspiraciones",
                timestamp: new Date("2026-05-05T03:13:08.915Z"),
                readTime: 9,
                random: 0.620517931447368
            },
            {
                id: 2,
                slug: "post-2",
                title: "La primera foto de Pie Grande",
                content: "Contenido completo del post 2. ¿Realidad o fraude?",
                image: "/assets/img2.jpg",
                category: "Criptidos",
                timestamp: new Date("2026-04-23T13:26:28.915Z"),
                readTime: 9,
                random: 0.943350074712689
            },
            {
                id: 3,
                slug: "post-3",
                title: "Los hombres de negro",
                content: "Contenido completo del post 3. Testigos aseguran haber sido visitados.",
                image: "/assets/img3.jpg",
                category: "Ovnis",
                timestamp: new Date("2026-04-11T23:39:48.915Z"),
                readTime: 11,
                random: 0.393964687697619
            },
            {
                id: 4,
                slug: "post-4",
                title: "La historia del Nahuelito en México",
                content: "Contenido completo del post 4. Criaturas en lagos profundos.",
                image: "/assets/img4.jpg",
                category: "Gobierno",
                timestamp: new Date("2026-03-31T09:53:08.915Z"),
                readTime: 6,
                random: 0.692692754264027
            },
            {
                id: 5,
                slug: "post-5",
                title: "Supuesta criatura no reconocida en USA",
                content: "Contenido completo del post 5. Evidencia en video de un nuevo espécimen.",
                image: "/assets/img5.jpg",
                category: "Misterios",
                timestamp: new Date("2026-03-19T20:06:28.915Z"),
                readTime: 9,
                random: 0.508541782290034
            },
            {
                id: 6,
                slug: "post-6",
                title: "El monstro del lago Van",
                content: "Contenido completo del post 6. Una leyenda que cobra vida.",
                image: "/assets/img6.jpg",
                category: "Conspiraciones",
                timestamp: new Date("2026-03-08T06:19:48.915Z"),
                readTime: 11,
                random: 0.544557186522797
            },
            {
                id: 7,
                slug: "post-7",
                title: "Gatos fantasmas: ¿Existen?",
                content: "Contenido completo del post 7. Fenómenos paranormales con mascotas.",
                image: "/assets/img7.jpg",
                category: "Criptidos",
                timestamp: new Date("2026-02-24T16:33:08.916Z"),
                readTime: 12,
                random: 0.029350449554207
            }
        ];

        await db.collection("posts").insertMany(posts);

        console.log("✅ Base de datos poblada con éxito.");
        console.log(`👉 ${posts.length} posts insertados.`);
        console.log("👉 Usuario: ya se la sabanas");

    } catch (error) {
        console.error("❌ Error en el seed:", error);
    } finally {
        await client.close();
    }
}

seed();
