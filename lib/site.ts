/**
 * TODO el contenido del sitio vive aquí (y los artículos en content/posts).
 * Una sección se oculta sola si su valor es null o una lista vacía.
 */

export type SocialKind =
  | "x" | "linkedin" | "bluesky" | "threads" | "github" | "instagram" | "youtube" | "email" | "facebook" | "whatsapp";
export type Cta = { label: string; href: string };
export type Project = { title: string; kind: string; description: string; tags: string[]; image?: string; ctas: Cta[] };
export type Experience = { role: string; company: string; place: string; period: string; start: string; end?: string; summary: string; highlights: string[]; tags: string[] };
export type Certification = { name: string; issuer: string; date: string };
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

  /**
   * Libro (sección "Mi libro"). Mientras title esté vacío, la sección solo se ve en desarrollo.
   * status: "publicado" | "preventa" | "proximamente".
   */
  book: {
    title: "Seguro en la era de la IA",
    subtitle: "Lo que viene en ciberseguridad en 2027 y cómo protegerte",
    status: "proximamente" as "publicado" | "preventa" | "proximamente",
    /** 2–3 párrafos: de qué trata y a quién ayuda. */
    paragraphs: [
      "Estafas con voces clonadas, mensajes falsos sin una sola falta de ortografía y programas que actúan por su cuenta: la inteligencia artificial cambió la forma de engañarnos, y también la de defendernos.",
      "Estoy escribiendo una guía de ciberseguridad para personas, familias y pequeños negocios de México. Sin tecnicismos, con casos documentados, fuentes a la vista y acciones concretas al final de cada capítulo.",
    ] as string[],
    /** Lo que aprenderá el lector (viñetas). */
    learn: [
      "Reconocer estafas con voz clonada, mensajes, correos y códigos QR falsos",
      "Usar asistentes y agentes de IA sin entregarles las llaves de tu vida digital",
      "Proteger tus cuentas, tus aparatos y tu dinero con medidas sencillas",
      "Saber qué hacer, paso a paso, si ya caíste en un fraude",
    ] as string[],
    cover: "", // portada vertical, p. ej. "/images/libro-portada.jpg" (proporción 2:3)
    ctas: [] as Cta[], // p. ej. { label: "Comprar en Amazon", href: "https://..." }
    preview: "/estafas-con-voz-clonada-ia", // capítulo de muestra; vacío = sin botón
    details: {
      published: "", // AAAA-MM-DD
      pages: 0,
      isbn: "",
      formats: [] as string[], // p. ej. ["Kindle", "Pasta blanda"]
      language: "es",
    },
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

  /** Experiencia (sección "Experiencia"). La más reciente primero; end vacío = actualidad. */
  experience: [
    {
      role: "Técnico de Soporte y Desarrollador Web (Freelance)",
      company: "SoftHard México",
      place: "Remoto · México y el mundo",
      period: "07/2026 – Actualidad",
      start: "2026-07",
      summary:
        "Soporte técnico, desarrollo web y ciberseguridad para negocios: desde el análisis de la necesidad hasta la implementación y las pruebas.",
      highlights: [
        "Soporte remoto de Windows, software, controladores y redes.",
        "Implementación y configuración de CCTV.",
        "Gestión de identidades y accesos con Microsoft Entra ID y Microsoft 365.",
        "Aplicaciones web con PHP, Laravel, React, MySQL y APIs REST.",
      ],
      tags: ["Soporte técnico", "Desarrollo web", "Microsoft 365", "CCTV"],
    },
    {
      role: "Técnico de Soporte de Sistemas · Hotelería",
      company: "Hotel Colonial Playa del Carmen",
      place: "Playa del Carmen, Quintana Roo",
      period: "02/2024 – 07/2026",
      start: "2024-02",
      end: "2026-07",
      summary:
        "Más de 2 años dando soporte de sistemas a todos los departamentos del hotel, con prioridad a las áreas en contacto directo con huéspedes, para que la operación hotelera no se detenga.",
      highlights: [
        "Uso y soporte a usuarios de Oracle OPERA PMS (reservaciones y recepción) y Oracle MICROS POS (punto de venta).",
        "Odoo ERP durante 1 año y 3 meses para la gestión de las operaciones del hotel.",
        "Infraestructura de TI: estaciones de trabajo, redes LAN y Wi-Fi, impresoras y periféricos; mantenimiento preventivo y correctivo.",
        "Cuentas y accesos con Active Directory, incidencias en sistema de tickets y respaldos de bases de datos SQL.",
        "Pruebas básicas de seguridad, capacitación a usuarios y mantenimiento del sitio web del hotel.",
      ],
      tags: ["Oracle OPERA PMS", "Oracle MICROS POS", "Odoo ERP", "Active Directory", "Redes LAN/Wi-Fi"],
    },
  ] as Experience[],

  /** Certificaciones (dentro de la sección "Experiencia"). */
  certifications: [
    { name: "CCNA (Cisco Certified Network Associate)", issuer: "Cisco", date: "2026-02" },
    { name: "CompTIA Security+", issuer: "CompTIA", date: "2025-07" },
    { name: "Microsoft Security, Compliance, and Identity Fundamentals (SC-900)", issuer: "Microsoft", date: "2025-04" },
  ] as Certification[],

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

/** ¿Ya hay libro cargado? */
export function hasBook() {
  return Boolean(site.book.title);
}

/** Menú lateral: solo las secciones que tienen contenido. */
export function navItems() {
  const items = [
    { id: "about", label: "Sobre mí", on: true },
    { id: "conoceme", label: "Video", on: hasVideo() },
    { id: "writing", label: "Escritos", on: true },
    { id: "talk", label: "Charla", on: !!site.talk },
    { id: "proyectos", label: "Proyectos", on: site.projects.length > 0 },
    { id: "experiencia", label: "Experiencia", on: site.experience.length > 0 },
    { id: "libro", label: "Libro", on: hasBook() },
    { id: "bio", label: "Biografía", on: site.bio.length > 0 },
    { id: "media", label: "Medios", on: site.media.items.length > 0 },
    { id: "research", label: "Investigación", on: !!site.research },
  ];
  return items.filter((i) => i.on).map(({ id, label }) => ({ id, label }));
}
