/**
 * TODO el contenido del sitio vive aquí (y los artículos en content/posts).
 * Una sección se oculta sola si su valor es null o una lista vacía.
 */

export type SocialKind =
  | "x" | "linkedin" | "bluesky" | "threads" | "github" | "instagram" | "youtube" | "email" | "facebook" | "whatsapp";
export type Cta = { label: string; href: string };
export type Project = { title: string; kind: string; description: string; tags: string[]; image?: string; ctas: Cta[] };
export type MediaItem = { date: string; text: string; type: "Audio" | "Video" | "Artículo"; href: string };

export const site = {
  // Orden: variable propia > dominio de producción que da Vercel > localhost en desarrollo.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  name: "Ing. Alexander Atarama",
  /** Código de Google Search Console (método "etiqueta HTML": solo el valor de content). */
  googleVerification: "",
  /** WhatsApp: código de país + número, solo dígitos. */
  whatsapp: "529986547219",
  /** Título del navegador y de Google (≈60 caracteres). */
  title: "Alexander Atarama | Desarrollador Web y Ciberseguridad en México",
  /** Descripción para Google y redes (≈155 caracteres). */
  description:
    "Desarrollador web y de software seguro en México, con proyectos remotos para todo el mundo. Páginas web, sistemas a medida y ciberseguridad. Cotiza hoy.",
  keywords: [
    "desarrollador web México", "desarrollo de software a medida", "ciberseguridad", "desarrollo seguro",
    "páginas web para negocios", "diseño web profesional", "soporte técnico remoto", "programador freelance México",
    "desarrollador web freelance", "web developer Mexico",
    "SoftHard México",
  ],

  about: {
    photo: "/images/perfil.jpeg" as string | null, // cuadrada, en public/images
    headline: "Desarrollador web y especialista en ciberseguridad",
    availability: "Disponible en México y el mundo",
    /** Frase grande de la portada; lo que va entre *asteriscos* se resalta. */
    statement: "Construyo páginas web y software *seguros* desde la primera línea de código.",
    intro:
      "Ingeniero al frente de SoftHard México: sitios web, sistemas a medida y soporte técnico para negocios de todo México y otros países, con ciberseguridad aplicada para proteger tus datos y los de tus clientes.",
    skills: ["Desarrollo web", "Software a medida", "Ciberseguridad", "Next.js", "React", "TypeScript", "JavaScript"],
    ctas: [
      { label: "Cotiza tu proyecto", href: "https://wa.me/529986547219?text=Hola%20Alexander%2C%20quiero%20cotizar%20un%20proyecto" },
      { label: "Ver proyectos", href: "#proyectos" },
    ] as Cta[],
    socials: [
      { kind: "linkedin", href: "https://www.linkedin.com/in/junalexdev" },
      { kind: "github", href: "https://github.com/junalexdev" },
      { kind: "facebook", href: "https://www.facebook.com/people/Softhard-Mexico/61593063435874/" },
      { kind: "whatsapp", href: "https://wa.me/529986547219" },
    ] as { kind: SocialKind; href: string }[],
  },

  /**
   * Video de presentación (sección "Conóceme"). Llena youtubeId O src; mientras ambos estén vacíos,
   * la sección solo se ve en desarrollo (npm run dev), nunca en el sitio publicado.
   */
  video: {
    title: "Conoce a Alexander Atarama, desarrollador web y especialista en ciberseguridad",
    description:
      "En un minuto te cuento quién soy, cómo trabajo y cómo desarrollo páginas web y software seguros para negocios de todo México y el mundo.",
    youtubeId: "",
    src: "", // p. ej. "/videos/presentacion.mp4"
    poster: "" as string, // opcional, p. ej. "/images/video-portada.jpg"
    duration: "", // visible, p. ej. "1:10"
    isoDuration: "", // para Google, p. ej. "PT1M10S"
    uploadDate: "", // AAAA-MM-DD
  },

  writing: {
    /** Artículos que se muestran en la portada; el resto queda en /escritos. */
    homeLimit: 3,
    intro:
      "Guías prácticas sobre páginas web, ciberseguridad y tecnología para negocios en México y en cualquier parte del mundo.",
  },

  talk: null as { title: string; text: string; cta: Cta } | null,

  /** Proyectos (sección "Proyectos"). El primero aparece primero. */
  projects: [
    {
      title: "Hardware Guard",
      kind: "Proyecto personal · Código abierto",
      description:
        "Herramienta de ciberseguridad que registra el hardware de tu computadora antes de llevarla al servicio técnico y, al recogerla, te dice si alguna pieza fue cambiada. Su modo vigilancia te avisa al celular en cuanto una pieza cambia. Un solo ejecutable, sin instalación y sin internet.",
      tags: ["Rust", "Ciberseguridad", "Windows · Linux · macOS", "Licencia MIT"],
      image: "/images/projects/hardware-guard-v2.jpg",
      ctas: [{ label: "Código en GitHub", href: "https://github.com/junalexdev/hardware-guard" }],
    },
    {
      title: "Boutique Living Uh May",
      kind: "Proyecto para cliente · Sitio web",
      description:
        "Sitio inmobiliario para la venta de terrenos en Francisco Uh May, cerca de Tulum: información de los lotes, preguntas frecuentes, versión en español e inglés y contacto directo por WhatsApp.",
      tags: ["HTML", "CSS", "JavaScript", "Español / inglés"],
      image: "/images/projects/boutique-living-v1.jpg",
      ctas: [
        { label: "Ver sitio publicado", href: "https://boutiquelivinguhmaytulum.com/" },
        { label: "Código en GitHub", href: "https://github.com/junalexdev/project_devtulum" },
      ],
    },
  ] as Project[],

  /** Biografía: admite enlaces con formato [texto](url). */
  bio: [
    "Trabajo con una idea sencilla: la tecnología debe ayudarte a resolver un problema y ser fácil de entender. Desde una página web hasta una herramienta para tu negocio o la revisión de una computadora, el primer paso es escuchar lo que necesitas.",
    "Con [SoftHard México](https://www.facebook.com/people/Softhard-Mexico/61593063435874/) ofrezco tres servicios: desarrollo web (sitios que presentan tu idea, se adaptan al celular y hacen sencillo el siguiente paso), software a medida (herramientas para organizar tareas y atender necesidades concretas de tu operación) y soporte técnico (revisión de fallas, mantenimiento y orientación clara).",
    "Trabajo de forma remota con negocios de todo México y de otros países. Para cotizar un proyecto o la revisión de un equipo, [escríbeme por WhatsApp](https://wa.me/529986547219).",
  ] as string[],

  media: {
    intro: "Una selección de entrevistas, podcasts y artículos en medios.",
    items: [] as MediaItem[],
  },

  research: null as { text: string; cta: Cta } | null,
};

/** Enlace de WhatsApp con un mensaje ya escrito. */
export function whatsappLink(text?: string) {
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** ¿Ya hay video cargado? */
export function hasVideo() {
  return Boolean(site.video.youtubeId || site.video.src);
}

/** Menú lateral: solo las secciones que tienen contenido. */
export function navItems() {
  const items = [
    { id: "about", label: "Sobre mí", on: true },
    { id: "conoceme", label: "Video", on: hasVideo() },
    { id: "writing", label: "Escritos", on: true },
    { id: "talk", label: "Charla", on: !!site.talk },
    { id: "proyectos", label: "Proyectos", on: site.projects.length > 0 },
    { id: "bio", label: "Biografía", on: site.bio.length > 0 },
    { id: "media", label: "Medios", on: site.media.items.length > 0 },
    { id: "research", label: "Investigación", on: !!site.research },
  ];
  return items.filter((i) => i.on).map(({ id, label }) => ({ id, label }));
}
