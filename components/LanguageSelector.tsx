"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./LanguageSelector.module.css";

const OPTIONS = [
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "it", label: "Italiano" },
  { code: "pt", label: "Português" },
  { code: "ja", label: "日本語" },
  { code: "zh", label: "中文" },
];
const ORIGINAL = "es";
const BLOCKS = "h1, h2, h3, h4, p, li, blockquote, figcaption, [data-i18n]";
const BATCH = 40; // bloques por petición
const BATCH_CHARS = 30_000; // y caracteres por petición (el servidor acepta hasta 40 000)

/** Agrupa los bloques en lotes que respetan ambos topes. */
function batches(source: string[]) {
  const out: string[][] = [];
  let cur: string[] = [];
  let size = 0;
  for (const text of source) {
    if (cur.length && (cur.length >= BATCH || size + text.length > BATCH_CHARS)) {
      out.push(cur);
      cur = [];
      size = 0;
    }
    cur.push(text);
    size += text.length;
  }
  if (cur.length) out.push(cur);
  return out;
}

/** Selector fijo arriba a la derecha: traduce el texto de #targetId con /api/translate. */
export default function LanguageSelector({ targetId }: { targetId: string }) {
  const pathname = usePathname();
  const [lang, setLang] = useState(ORIGINAL);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("No se pudo traducir");
  const originals = useRef<string[] | null>(null);
  const cache = useRef(new Map<string, string[]>());

  // Página nueva: se vuelve al original y se olvida la caché de la página anterior.
  useEffect(() => {
    originals.current = null;
    cache.current.clear();
    setLang(ORIGINAL);
    setStatus("idle");
    document.documentElement.lang = ORIGINAL;
  }, [pathname]);

  function blocks() {
    const root = document.getElementById(targetId);
    if (!root) return [];
    return Array.from(root.querySelectorAll<HTMLElement>(BLOCKS)).filter(
      (el) => el.innerText.trim() && !el.parentElement?.closest(BLOCKS),
    );
  }

  async function change(next: string) {
    const els = blocks();
    if (!originals.current) originals.current = els.map((el) => el.innerHTML);
    const source = originals.current;

    if (next === ORIGINAL) {
      els.forEach((el, i) => (el.innerHTML = source[i] ?? el.innerHTML));
      document.documentElement.lang = ORIGINAL;
      setLang(next);
      return;
    }

    setStatus("loading");
    try {
      let translated = cache.current.get(next);
      if (!translated) {
        translated = [];
        for (const texts of batches(source)) {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts, targetLang: next }),
          });
          if (!res.ok) {
            const body: { error?: string } = await res.json().catch(() => ({}));
            throw new Error(res.status === 429 && body.error ? body.error : "No se pudo traducir");
          }
          const data: { translations: string[] } = await res.json();
          translated.push(...data.translations);
        }
        cache.current.set(next, translated);
      }
      els.forEach((el, i) => (el.innerHTML = translated![i] ?? source[i]));
      document.documentElement.lang = next;
      setLang(next);
      setStatus("idle");
    } catch (e) {
      setErrorMsg(e instanceof Error && e.message ? e.message : "No se pudo traducir");
      setStatus("error");
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.translationStatus} role="status" aria-live="polite">
        {status === "loading" && <span className={styles.loading}>Traduciendo…</span>}
        {status === "error" && <span className={styles.error}>{errorMsg}</span>}
      </div>
      <label htmlFor="lang" className={styles.srOnly}>Idioma</label>
      <select id="lang" className={styles.select} value={lang} disabled={status === "loading"} onChange={(e) => change(e.target.value)}>
        {OPTIONS.map((o) => <option key={o.code} value={o.code}>{o.label}</option>)}
      </select>
    </div>
  );
}
