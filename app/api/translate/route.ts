import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkTranslateLimit, clientIp, sameOrigin } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const maxDuration = 60;

const LANGUAGES: Record<string, string> = {
  es: "Spanish",
  en: "English",
  fr: "French",
  de: "German",
  pt: "Portuguese",
  it: "Italian",
  ja: "Japanese",
  zh: "Simplified Chinese",
};

// Tope por petición: un lote del selector (40 bloques) de un artículo largo cabe de sobra.
const MAX_TOTAL_CHARS = 40_000;

const RequestSchema = z.object({
  texts: z
    .array(z.string().max(8000))
    .min(1)
    .max(40)
    .refine((t) => t.reduce((n, s) => n + s.length, 0) <= MAX_TOTAL_CHARS, "Texto demasiado largo"),
  targetLang: z.string().refine((l) => l in LANGUAGES, "Idioma no soportado"),
});

const OutputSchema = z.object({ translations: z.array(z.string()) });

// Lee ANTHROPIC_API_KEY (o el perfil de `ant auth login` en local).
const client = new Anthropic();

// Caché en memoria por instancia: evita pagar dos veces la misma traducción.
const cache = new Map<string, string[]>();

export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "Origen no permitido" }, { status: 403 });
  }
  const parsed = RequestSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }
  const { texts, targetLang } = parsed.data;
  const key = `${targetLang}:${JSON.stringify(texts)}`;
  const hit = cache.get(key);
  if (hit) return NextResponse.json({ translations: hit });

  // Solo las traducciones nuevas (las que cuestan) consumen del límite.
  const limit = await checkTranslateLimit(clientIp(req));
  if (!limit.ok) {
    const error =
      limit.scope === "ip"
        ? "Llegaste al límite de traducciones. Intenta en unos minutos."
        : "Se alcanzó el límite diario de traducciones del sitio. Intenta mañana.";
    return NextResponse.json(
      { error },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } },
    );
  }

  try {
    const response = await client.beta.messages.parse({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low", format: zodOutputFormat(OutputSchema) },
      system:
        `You translate website articles into ${LANGUAGES[targetLang]}. ` +
        "You receive a JSON array of HTML fragments. Return one translation per fragment, in the same order. " +
        "Keep every HTML tag, attribute and URL exactly as it is; translate only the human-readable text. " +
        "Do not add commentary.",
      messages: [{ role: "user", content: JSON.stringify(texts) }],
    });

    if (response.stop_reason === "refusal") {
      return NextResponse.json({ error: "No se pudo traducir este texto." }, { status: 422 });
    }
    const out = response.parsed_output;
    if (!out || out.translations.length !== texts.length) {
      return NextResponse.json({ error: "Respuesta de traducción incompleta." }, { status: 502 });
    }
    cache.set(key, out.translations);
    return NextResponse.json({ translations: out.translations });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return NextResponse.json({ error: "Demasiadas solicitudes, intenta en un momento." }, { status: 429 });
    }
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.CredentialsError) {
      console.error("translate: falta ANTHROPIC_API_KEY o es inválida");
      return NextResponse.json({ error: "Traducción no configurada." }, { status: 503 });
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`translate: error ${error.status}`, error.message);
      return NextResponse.json({ error: "Error del servicio de traducción." }, { status: 502 });
    }
    throw error;
  }
}
