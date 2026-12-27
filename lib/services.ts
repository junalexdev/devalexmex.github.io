/**
 * Páginas de servicio (/servicios/<slug>). Cada una apunta a una búsqueda concreta en Google.
 * Sin precios propios: el usuario aún no los ha definido.
 */

export type Service = {
  slug: string;
  /** Nombre corto (tarjetas, menú, migas). */
  name: string;
  /** Título para Google (≈60 caracteres). */
  title: string;
  /** Descripción para Google (≈155 caracteres). */
  description: string;
  /** Resumen para la tarjeta de la portada. */
  summary: string;
  /** Primer párrafo: responde directo qué ofreces y a quién. */
  lead: string;
  forWho: string[];
  includes: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  /** Artículos relacionados (slugs de content/posts). */
  related: string[];
  whatsappText: string;
  icon: "web" | "code" | "shield";
};

export const services: Service[] = [
  {
    slug: "desarrollo-web",
    name: "Desarrollo web",
    title: "Desarrollo de páginas web para negocios en México",
    description:
      "Diseño y desarrollo de páginas web profesionales, rápidas y seguras para negocios en México y el mundo. Listas para el celular y para Google. Cotiza gratis.",
    summary: "Páginas web profesionales, rápidas y seguras, pensadas para el celular y para aparecer en Google.",
    lead:
      "Diseño y desarrollo páginas web para negocios de todo México y de otros países: sitios rápidos, que se ven bien en el celular, preparados para aparecer en Google y protegidos desde el primer día. Trabajo de forma remota y hablas directamente conmigo durante todo el proyecto.",
    forWho: [
      "Negocios que todavía no tienen página web y dependen solo de redes sociales.",
      "Empresas con una página vieja, lenta o que no se ve bien en el celular.",
      "Hoteles, rentas vacacionales, inmobiliarias, consultorios, restaurantes y profesionistas que quieren recibir clientes por WhatsApp o formulario.",
      "Proyectos que necesitan su sitio en español e inglés.",
    ],
    includes: [
      { title: "Diseño a la medida", text: "Un diseño propio que refleja tu marca, no una plantilla genérica." },
      { title: "Adaptada al celular", text: "La mayoría de tus clientes te va a visitar desde el teléfono; la página se piensa primero para ellos." },
      { title: "SEO desde el inicio", text: "Títulos, descripciones, velocidad, mapa del sitio y datos estructurados para que Google entienda tu negocio." },
      { title: "Seguridad incluida", text: "HTTPS, formularios protegidos contra spam y buenas prácticas para que tu sitio no sea un blanco fácil." },
      { title: "Contacto directo", text: "Botones de WhatsApp, llamada o formulario para que el siguiente paso de tu cliente sea sencillo." },
      { title: "Varios idiomas", text: "Versión en inglés u otros idiomas si atiendes turismo o clientes extranjeros." },
    ],
    process: [
      { title: "Platicamos", text: "Me cuentas tu negocio, tus clientes y qué quieres lograr con la página." },
      { title: "Propuesta y cotización", text: "Te envío por escrito qué incluye, en cuánto tiempo y cuánto cuesta, sin letras chiquitas." },
      { title: "Diseño y desarrollo", text: "Te muestro avances para que opines antes de publicar." },
      { title: "Publicación y entrega", text: "Publico tu sitio, lo doy de alta en Google y te explico cómo actualizarlo." },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta una página web?",
        a: "Depende del número de secciones, funciones y del contenido que ya tengas. Te doy una cotización por escrito después de platicar tu proyecto. Si quieres una referencia del mercado, revisa mi guía de precios de páginas web en México.",
      },
      {
        q: "¿Cuánto tarda en estar lista?",
        a: "Una página informativa suele tomar algunas semanas; un sitio con más secciones o funciones, más tiempo. El plazo exacto queda en la cotización y depende también de que el contenido (textos y fotos) esté listo.",
      },
      {
        q: "¿Trabajas con negocios fuera de mi ciudad?",
        a: "Sí. Trabajo de forma remota con negocios de todo México y de otros países, por videollamada, WhatsApp y correo.",
      },
      {
        q: "¿La página va a aparecer en Google?",
        a: "Entrego el sitio preparado técnicamente para Google y lo doy de alta en Google Search Console. Aparecer en los primeros lugares depende además de la competencia y del contenido que publiques con el tiempo.",
      },
    ],
    related: ["cuanto-cuesta-una-pagina-web-en-mexico", "como-saber-si-tu-pagina-web-es-segura"],
    whatsappText: "Hola Alexander, quiero cotizar una página web para mi negocio.",
    icon: "web",
  },
  {
    slug: "software-a-medida",
    name: "Software a medida",
    title: "Desarrollo de software a medida para empresas y pymes",
    description:
      "Sistemas y aplicaciones web a medida para empresas y pymes en México y el mundo: inventarios, citas, reportes y automatización, con seguridad desde el diseño.",
    summary: "Sistemas y aplicaciones web hechos para tu operación: inventarios, citas, reportes y automatización.",
    lead:
      "Desarrollo software a medida para empresas y pymes: sistemas web que organizan tu operación, automatizan tareas repetitivas y reemplazan hojas de cálculo que ya no alcanzan. Cada sistema se diseña con la seguridad como requisito, porque guarda la información más importante de tu negocio.",
    forWho: [
      "Negocios que controlan inventario, ventas o citas en Excel, cuadernos o mensajes de WhatsApp.",
      "Equipos que repiten a mano las mismas tareas todos los días.",
      "Empresas que necesitan un panel para sus clientes, empleados o sucursales.",
      "Proyectos que necesitan conectar sistemas que hoy no se hablan entre sí.",
    ],
    includes: [
      { title: "Análisis de tu proceso", text: "Antes de programar entiendo cómo trabajas hoy y qué te quita más tiempo." },
      { title: "Aplicación web", text: "Funciona desde el navegador en computadora y celular, sin instalar nada." },
      { title: "Usuarios y permisos", text: "Cada persona ve y modifica solo lo que le corresponde." },
      { title: "Reportes", text: "La información de tu negocio, clara y lista para tomar decisiones." },
      { title: "Integraciones", text: "Conexión con WhatsApp, correo, pagos u otros sistemas cuando hace falta." },
      { title: "Seguridad y respaldos", text: "Datos protegidos, accesos controlados y respaldos para no perder información." },
    ],
    process: [
      { title: "Diagnóstico", text: "Revisamos juntos tu proceso actual y qué problema resolverá el sistema." },
      { title: "Propuesta", text: "Te presento las funciones, etapas, tiempos y costo por escrito." },
      { title: "Desarrollo por etapas", text: "Entrego partes funcionales para que las pruebes desde el principio." },
      { title: "Capacitación y soporte", text: "Te enseño a usarlo y acordamos cómo será el mantenimiento." },
    ],
    faqs: [
      {
        q: "¿Qué ventaja tiene un software a medida frente a uno ya hecho?",
        a: "Un programa ya hecho te obliga a adaptarte a él. Uno a medida se adapta a tu forma de trabajar, incluye solo lo que necesitas y puede crecer contigo.",
      },
      {
        q: "¿Cuánto cuesta un sistema a medida?",
        a: "Depende de las funciones, el número de usuarios y las integraciones. Por eso empiezo con un diagnóstico; después te doy una cotización por etapas, para que puedas empezar por lo más importante.",
      },
      {
        q: "¿Puedo empezar con algo pequeño?",
        a: "Sí, y es lo que recomiendo: una primera versión con lo esencial que resuelva el problema principal, y después crecer con lo que realmente se use.",
      },
      {
        q: "¿Quién es dueño del sistema?",
        a: "Tú. Lo acordamos por escrito en la propuesta, incluyendo el código y los datos.",
      },
    ],
    related: ["errores-de-ciberseguridad-en-negocios-pequenos"],
    whatsappText: "Hola Alexander, quiero cotizar un sistema a medida para mi negocio.",
    icon: "code",
  },
  {
    slug: "ciberseguridad",
    name: "Ciberseguridad",
    title: "Ciberseguridad para pymes y páginas web en México",
    description:
      "Servicios de ciberseguridad para pymes y páginas web en México y el mundo: revisión de seguridad, protección de cuentas, respaldos y capacitación contra fraudes.",
    summary: "Revisión de seguridad de tu página y tu negocio, protección de cuentas, respaldos y prevención de fraudes.",
    lead:
      "Ayudo a pymes y negocios a protegerse de los ataques más comunes: robo de cuentas, fraudes por correo y WhatsApp, páginas web vulneradas y pérdida de información. Reviso dónde estás expuesto, te explico los riesgos en palabras claras y te ayudo a corregirlos.",
    forWho: [
      "Negocios que nunca han revisado la seguridad de su página web o sus cuentas.",
      "Empresas que ya sufrieron un fraude, un hackeo o una pérdida de información.",
      "Equipos que manejan datos de clientes, pagos o facturación.",
      "Dueños de negocio que quieren capacitar a su personal contra estafas digitales.",
    ],
    includes: [
      { title: "Revisión de tu página web", text: "HTTPS, actualizaciones, formularios, accesos y configuración del servidor." },
      { title: "Protección de cuentas", text: "Verificación en dos pasos, contraseñas y control de quién tiene acceso a qué." },
      { title: "Respaldos", text: "Un plan de respaldos que funcione cuando de verdad lo necesites." },
      { title: "Prevención de fraudes", text: "Cómo reconocer correos, mensajes y llamadas falsas, incluidos los hechos con inteligencia artificial." },
      { title: "Equipos y red", text: "Computadoras actualizadas, Wi-Fi separada para clientes y buenas prácticas de uso." },
      { title: "Informe claro", text: "Te entrego qué encontré, qué tan urgente es y cómo corregirlo, sin tecnicismos." },
    ],
    process: [
      { title: "Platicamos", text: "Me cuentas cómo trabaja tu negocio y qué te preocupa." },
      { title: "Revisión", text: "Analizo tu página, tus cuentas y tus prácticas con tu autorización." },
      { title: "Informe", text: "Te explico los hallazgos ordenados por prioridad." },
      { title: "Corrección", text: "Te ayudo a corregir lo urgente y dejamos un plan para lo demás." },
    ],
    faqs: [
      {
        q: "¿Mi negocio es demasiado pequeño para que lo ataquen?",
        a: "No. La mayoría de los ataques son automáticos y buscan cualquier página o cuenta vulnerable, sin importar su tamaño. Los negocios pequeños suelen ser el blanco más fácil.",
      },
      {
        q: "¿Qué hago si ya me hackearon?",
        a: "Cambia las contraseñas desde un equipo limpio, activa la verificación en dos pasos y escríbeme lo antes posible. Si hubo un fraude bancario, llama de inmediato a tu banco.",
      },
      {
        q: "¿La revisión afecta mi página o mi operación?",
        a: "No. La revisión se hace con tu autorización y de forma que no interrumpa tu operación; si alguna prueba tiene riesgo, te lo consulto antes.",
      },
      {
        q: "¿Atiendes de forma remota?",
        a: "Sí. La mayoría de las revisiones se hacen a distancia para negocios de todo México y de otros países.",
      },
    ],
    related: ["errores-de-ciberseguridad-en-negocios-pequenos", "como-saber-si-tu-pagina-web-es-segura"],
    whatsappText: "Hola Alexander, quiero una revisión de ciberseguridad para mi negocio.",
    icon: "shield",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
