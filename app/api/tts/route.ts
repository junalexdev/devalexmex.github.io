import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const RequestSchema = z.object({ text: z.string().min(1).max(5000) });

/** El cliente consulta esto al cargar para saber si hay voz del servidor. */
export function GET() {
  return NextResponse.json({ enabled: Boolean(process.env.TTS_API_URL) });
}

/**
 * Proxy opcional a un servicio de voz (TTS_API_URL). Mantiene la clave en el servidor.
 * Si no está configurado responde 501 y el cliente usa la voz del navegador.
 */
export async function POST(req: Request) {
  const url = process.env.TTS_API_URL;
  if (!url) {
    return NextResponse.json({ error: "TTS no configurado" }, { status: 501 });
  }
  const parsed = RequestSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }

  const upstream = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.TTS_API_KEY ? { Authorization: `Bearer ${process.env.TTS_API_KEY}` } : {}),
    },
    body: JSON.stringify({ text: parsed.data.text }),
  });
  if (!upstream.ok || !upstream.body) {
    console.error(`tts: el servicio respondió ${upstream.status}`);
    return NextResponse.json({ error: "Error del servicio de voz" }, { status: 502 });
  }
  return new Response(upstream.body, {
    headers: {
      "Content-Type": upstream.headers.get("Content-Type") ?? "audio/mpeg",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
