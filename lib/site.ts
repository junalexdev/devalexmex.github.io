/**
 * TODO el contenido del sitio vive aquí (y los artículos en content/posts).
 * Una sección se oculta sola si su valor es null o una lista vacía.
 */

export type SocialKind = "x" | "linkedin" | "bluesky" | "threads" | "github" | "instagram" | "youtube" | "email";
export type Cta = { label: string; href: string };
export type MediaItem = { date: string; text: string; type: "Audio" | "Video" | "Artículo"; href: string };

export const site = {
  // Orden: variable propia > dominio de producción que da Vercel > localhost en desarrollo.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  name: "Ing. Alexander Atarama",
  description: "Sitio personal de Alexander Atarama: desarrollo, innovación y ciberseguridad.",

  about: {
    photo: null as string | null, // p. ej. "/images/retrato.jpg" (cuadrada, en public/images)
    intro: "Apasionado por el desarrollo, la innovación y la ciberseguridad.",
    socials: [
      { kind: "x", href: "https://x.com/" },
      { kind: "linkedin", href: "https://www.linkedin.com/" },
      { kind: "github", href: "https://github.com/" },
    ] as { kind: SocialKind; href: string }[],
  },

  writing: {
    intro: "Mis artículos y opiniones más recientes.",
  },

  talk: {
    title: "Título de una charla o video destacado",
    text: "Describe de qué trata la charla y por qué vale la pena verla.",
    cta: { label: "Ver en YouTube", href: "https://www.youtube.com/" },
  } as { title: string; text: string; cta: Cta } | null,

  book: {
    title: "Tu libro o proyecto principal",
    paragraphs: [
      "Primer párrafo: la idea central.",
      "Segundo párrafo: por qué importa y para quién es.",
    ],
    image: null as string | null, // portada, p. ej. "/images/portada.jpg"
    ctas: [
      { label: "Comprar", href: "https://example.com" },
      { label: "Sitio web", href: "https://example.com" },
    ] as Cta[],
  } as { title: string; paragraphs: string[]; image: string | null; ctas: Cta[] } | null,

  /** Biografía: admite enlaces con formato [texto](url). */
  bio: [
    "Párrafo de biografía: trayectoria y logros principales.",
    "Otro párrafo, por ejemplo sobre [tu empresa](https://example.com) o tus proyectos actuales.",
  ] as string[],

  media: {
    intro: "Una selección de entrevistas, podcasts y artículos en medios.",
    items: [
      { date: "2026-12-01", text: "Entrevista de ejemplo en un podcast sobre tecnología.", type: "Audio", href: "https://example.com" },
      { date: "2026-11-20", text: "Artículo de ejemplo en un medio sobre tu trabajo.", type: "Artículo", href: "https://example.com" },
      { date: "2026-11-02", text: "Video de ejemplo de una conferencia.", type: "Video", href: "https://example.com" },
    ] as MediaItem[],
  },

  research: {
    text: "Mis publicaciones académicas, artículos y citas.",
    cta: { label: "Google Scholar", href: "https://scholar.google.com/" },
  } as { text: string; cta: Cta } | null,
};

/** Menú lateral: solo las secciones que tienen contenido. */
export function navItems() {
  const items = [
    { id: "about", label: "Sobre mí", on: true },
    { id: "writing", label: "Escritos", on: true },
    { id: "talk", label: "Charla", on: !!site.talk },
    { id: "book", label: "Libro", on: !!site.book },
    { id: "bio", label: "Biografía", on: site.bio.length > 0 },
    { id: "media", label: "Medios", on: site.media.items.length > 0 },
    { id: "research", label: "Investigación", on: !!site.research },
  ];
  return items.filter((i) => i.on).map(({ id, label }) => ({ id, label }));
}
