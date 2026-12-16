# Sitio personal (Next.js)

Esqueleto de un sitio personal con la misma arquitectura que un sitio editorial moderno en Vercel:
portada por secciones, blog en Markdown, traducción con Claude y lectura en voz alta.

## Arquitectura

```
Navegador ──► CDN de Vercel ──► páginas estáticas (SSG + ISR cada 5 min)
                    │
                    └──► Route Handlers (funciones serverless)
                           ├─ GET  /api/posts      lista de artículos (JSON)
                           ├─ POST /api/translate  traduce el artículo con Claude
                           └─ POST /api/tts        proxy opcional a un servicio de voz
```

| Capa | Tecnología |
|---|---|
| Framework | Next.js 15 (App Router) + React 19 + TypeScript |
| Estilos | CSS Modules + variables CSS (modo claro/oscuro automático) |
| Fuentes | `next/font` (Inter + Newsreader, auto-hospedadas) |
| Contenido | Markdown en `content/posts` (gray-matter + remark) |
| Renderizado | `generateStaticParams` + `revalidate = 300` (ISR) |
| Traducción | `@anthropic-ai/sdk`, modelo `claude-opus-5-5`, salida estructurada con Zod |
| Voz | `/api/tts` si `TTS_API_URL` está configurado; si no, Web Speech API del navegador |
| SEO | `sitemap.ts`, `robots.ts`, metadatos Open Graph por artículo |
| Analítica | Cabin y/o Google Analytics 4, solo si se configuran |

```
app/
  layout.tsx            fuentes, metadatos globales, skip link, analítica
  page.tsx              portada: Sobre mí · Escritos · Proyectos
  [slug]/page.tsx       artículo: Escuchar + selector de idioma + Markdown
  api/{posts,translate,tts}/route.ts
  sitemap.ts  robots.ts  not-found.tsx
components/             Grid/Col (12 columnas), Section, StickyNav, SectionBlog,
                        ArticleCard, AppLink, ReadAloud, LanguageSelector, SkipLink, Analytics
content/posts/*.md      un archivo = un artículo
lib/posts.ts            lectura y conversión del Markdown
lib/site.ts             nombre, redes, proyectos y menú
```

## Uso

```bash
npm install
cp .env.example .env.local   # y completa los valores
npm run dev                  # http://localhost:3000
npm run build && npm start   # producción local
```

Credenciales para la traducción: en local, `ant auth login` (o define `ANTHROPIC_API_KEY`).
En Vercel, agrega `ANTHROPIC_API_KEY` en *Settings → Environment Variables*.

### Publicar un artículo

Crea `content/posts/mi-articulo.md`:

```markdown
---
title: "Título"
date: "2026-12-13"
description: "Resumen de una línea."
tags: ["Tema"]
# externalUrl: "https://medio.com/articulo"   # opcional: la tarjeta enlaza afuera
---

Texto en Markdown. Cada `## Subtítulo` es una sección para "Escuchar".
```

## Despliegue

Sube el repositorio a GitHub e impórtalo en Vercel. No necesita configuración extra.

## Notas

- La traducción tiene caché en memoria por instancia y en el navegador; para una caché
  persistente, guarda las traducciones en Vercel KV o similar.
- Las peticiones a Claude incluyen `fallbacks: "default"`: si el modelo rechaza un texto,
  la API reintenta con otro modelo dentro de la misma llamada.
- `/api/translate` está protegido (`lib/ratelimit.ts`): solo acepta peticiones del propio
  sitio, hasta 40 000 caracteres por petición, 6 traducciones cada 10 minutos por visitante
  y 300 al día en total. Las traducciones en caché no cuentan. Con Upstash Redis
  (Vercel → *Storage* → *Upstash for Redis*) el conteo es global; sin él, se cuenta en
  memoria por instancia, que es menos exacto.
