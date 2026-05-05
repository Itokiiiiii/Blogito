// lib/getPost.ts
export type Post = {
  id: number;
  title: string;
  content: string;
  image: string;
  category: string;
  timestamp: string;
  readTime: number;
  random?: number;       
};

const images = [
  "/assets/img1.jpg",
  "/assets/img2.jpg",
  "/assets/img3.jpg",
  "/assets/img4.jpg",
  "/assets/img5.jpg",
  "/assets/img6.jpg",
  "/assets/img7.jpg",
];

const categories = ["Conspiraciones", "Criptidos", "Ovnis", "Gobierno", "Misterios"];

const titles = [
  "Ovni caprtado en carretear",
  "La primera foto de Pie Grande",
  "Los hombres de negro",
  "La historia del Nahuelito en México",
  "Supuesta criatura no reconocida en un lago en USA",
  "El monstro del lago Van",
  "Gatos fantasmmas: Existen?",
];

export async function getPosts(options?: RequestInit): Promise<Post[]> {
  // Fetch que simula el cache de Next
  await fetch("https://example.com", options);

  return Array.from({ length: 7 }).map((_, i) => {
    const id = i + 1;
    return {
      id,
      slug: `post-${id}`,
      title: titles[i] || `Post ${id}`,
      content: `Contenido completo del post ${id}.`,
      image: images[i % images.length],
      category: categories[i % categories.length],
      timestamp: new Date(Date.now() - i * 1000000000).toISOString(),
      readTime: Math.floor(Math.random() * 8) + 5,
      random: Math.random(),
    };
  });
}

export async function getPostById(id: number, options?: RequestInit) {
  const posts = await getPosts(options);
  return posts.find((p) => p.id === id);
}