---
title: "Cómo está construido este sitio"
date: "2026-12-10"
description: "Next.js con App Router, CSS Modules, Markdown y despliegue en Vercel."
tags: ["Tecnología", "Web"]
---

El sitio se genera de forma estática en el momento del build. Las páginas se sirven desde la CDN de Vercel y se regeneran cada cinco minutos (ISR).

## Piezas

- **App Router**: `app/page.tsx` para la portada y `app/[slug]/page.tsx` para cada artículo.
- **CSS Modules**: cada componente tiene su propia hoja de estilos.
- **Route Handlers**: `/api/posts`, `/api/translate` y `/api/tts`.

## Por qué así

Es un sitio de contenido: casi todo puede generarse de antemano, y solo traducir y leer en voz alta necesitan un servidor.
