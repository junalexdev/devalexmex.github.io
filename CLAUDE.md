# Sitio personal de Alexander Atarama (SoftHard México)

Portafolio profesional en Next.js 15 (App Router, CSS Modules). Objetivo principal: **posicionamiento en Google (SEO)** para que clientes de México y del mundo encuentren y contraten a Alexander como desarrollador web y especialista en ciberseguridad.

- Repo: github.com/junalexdev/devalexmex.github.io
- Producción: https://devalexmex-github-io.vercel.app (Vercel publica automáticamente cada push a `main`; las ramas tienen vista previa).
- Idioma del contenido y de las respuestas al usuario: **español de México**.

## Dónde está cada cosa

- `lib/site.ts`: todo el contenido del sitio (título, descripción, palabras clave, presentación, redes, proyectos, WhatsApp). Cambia los textos aquí, no en los componentes.
- `app/page.tsx`: portada (hero, artículos, proyectos) y JSON-LD (Person, ProfessionalService, SoftwareApplication).
- `app/[slug]/page.tsx`: página de cada artículo (metadatos, BlogPosting JSON-LD, caja de llamada a la acción por WhatsApp).
- `app/escritos/page.tsx`: lista completa de artículos con buscador.
- `content/posts/*.md`: artículos. Frontmatter: `title`, `date`, `updated`, `description`, `tags`, `image`, `cta`.
- `scripts/generar-portadas.js`: genera las portadas 1200x675 (colores de marca: azul marino `#000f26`, azul `#1a6dff`, cian `#3fa9ff`). Si cambias una portada, sube `VERSION` para que no se quede la imagen vieja en caché.
- `app/sitemap.ts`, `app/manifest.ts`, `app/icon.png`, `app/favicon.ico`: SEO e íconos (logo SoftHard México).

## Reglas

- **No borrar** `public/google8041d6e43f73842b.html` (verificación de Google Search Console).
- WhatsApp: `529986547219` (+52 998 654 7219). Usa `whatsappLink()` de `lib/site.ts`.
- Cobertura: **todo México y el mundo (remoto)**. No limitar los textos a Cancún, Playa del Carmen o Tulum.
- La portada muestra solo 3 artículos (`site.writing.homeLimit`); el resto está en `/escritos`.
- Los precios de los artículos son **referencias del mercado**, no tarifas de Alexander (aún no ha dado las suyas).
- Artículos nuevos: pensados para búsquedas reales en Google, respuesta directa en el primer párrafo, subtítulos claros, enlaces a los otros artículos, `updated` al día, portada generada con el script y un `cta`.
- Commits con identidad noreply: `Alexander Atarama <227938132+junalexdev@users.noreply.github.com>`. Nunca publicar el correo personal.
- Pedir confirmación al usuario antes de subir cambios (push) a `main`.

## Comprobar antes de subir

```bash
npm run typecheck
npm run build
```

## Proyectos relacionados

- Hardware Guard (Rust, código abierto, MIT): github.com/junalexdev/hardware-guard. Nunca subir su carpeta `dist/` (contiene escaneos reales con números de serie).

## Ideas pendientes

Páginas de servicio (/desarrollo-web, /ciberseguridad, /software-a-medida), dominio propio, versión en inglés (/en), voz neural para "Escuchar", cambiar el color de acento naranja por el azul del logo, rangos de precios propios.
