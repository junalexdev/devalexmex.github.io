"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./ReadAloud.module.css";

/** Cada <h2> dentro del objetivo abre una sección nueva. */
function getSections(root: HTMLElement): string[] {
  const sections: string[] = [];
  let current = "";
  root.querySelectorAll<HTMLElement>("h1, h2, h3, p, li, blockquote").forEach((el) => {
    if (el.parentElement?.closest("li, blockquote")) return;
    if (el.closest("[data-no-read]")) return;
    if (el.tagName === "H2" && current.trim()) {
      sections.push(current.trim());
      current = "";
    }
    current += `${el.innerText}.\n`;
  });
  if (current.trim()) sections.push(current.trim());
  return sections;
}

function SpeakerIcon() {
  return (
    <svg className={styles.speakerIcon} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
      <path d="M2.5 6h2.5l3-2.5v9L5 10H2.5z" strokeLinejoin="round" />
      <path d="M10.5 6a2.5 2.5 0 010 4M12 4.5a4.5 4.5 0 010 7" strokeLinecap="round" />
    </svg>
  );
}

/** Parte un texto en frases cortas: Chrome corta en silencio las lecturas largas. */
function toChunks(text: string): string[] {
  const out: string[] = [];
  for (const line of text.split(/\n+/)) {
    for (const sentence of line.match(/[^.!?¿¡]+[.!?]*|[¿¡][^?!]+[?!]?/g) ?? [line]) {
      let rest = sentence.trim();
      while (rest.length > 220) {
        const cut = rest.lastIndexOf(",", 220) > 80 ? rest.lastIndexOf(",", 220) + 1 : rest.lastIndexOf(" ", 220);
        out.push(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
      }
      if (!rest.replace(/[.\s]/g, "")) continue;
      // "1." o "p." sueltos se unen a la frase siguiente para que no suenen cortados
      if (out.length && out[out.length - 1].length < 5) out[out.length - 1] += ` ${rest}`;
      else out.push(rest);
    }
  }
  return out;
}

/**
 * Elige la voz más natural y clara disponible en el dispositivo para el idioma de la página.
 * Prioriza voces neuronales (Edge "Natural", Google, Apple mejoradas) y español de México.
 */
function pickVoice(lang: string): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const base = lang.toLowerCase().split("-")[0];
  const candidates = voices.filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith(base));
  if (!candidates.length) return null;
  const score = (v: SpeechSynthesisVoice) => {
    const name = v.name.toLowerCase();
    const vl = v.lang.toLowerCase().replace("_", "-");
    let s = 0;
    if (/natural|neural|online/.test(name)) s += 60;              // Edge: Dalia, Jorge… (neuronales)
    if (/google/.test(name)) s += 45;                             // Chrome: "Google español…"
    if (/premium|enhanced|mejorad|siri/.test(name)) s += 40;      // Apple de alta calidad
    if (/paulina|dalia|jorge|marisol|juan|mónica|monica|sabina/.test(name)) s += 15;
    if (base === "es") {
      if (vl === "es-mx") s += 20;
      else if (vl === "es-us" || vl === "es-419") s += 14;
      else if (vl === "es-es") s += 8;
    }
    if (/espeak|robot|compact/.test(name)) s -= 50;               // voces sintéticas antiguas
    if (v.localService) s += 2;
    return s;
  };
  return candidates.sort((a, b) => score(b) - score(a))[0];
}

/** "Escuchar": lee en voz alta el elemento #targetId (servicio de voz o la mejor voz del navegador). */
export default function ReadAloud({ targetId, showSections = false }: { targetId: string; showSections?: boolean }) {
  const [speaking, setSpeaking] = useState(false);
  const [index, setIndex] = useState(0);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const serverTts = useRef(false);
  const session = useRef(0); // invalida callbacks de lecturas anteriores
  const keepAlive = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const root = document.getElementById(targetId);
    if (root) setTotal(getSections(root).length);
    // Se consulta al cargar (no al hacer clic) para no perder el permiso de audio del clic en Safari.
    fetch("/api/tts").then((r) => r.ok && r.json()).then((d) => { serverTts.current = Boolean(d?.enabled); }).catch(() => {});
    // Chrome carga la lista de voces de forma asíncrona.
    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.addEventListener?.("voiceschanged", () => window.speechSynthesis.getVoices());
    }
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId]);

  function stop() {
    session.current++;
    if (keepAlive.current) clearInterval(keepAlive.current);
    keepAlive.current = null;
    const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    if (synth && (synth.speaking || synth.pending)) synth.cancel();
    audio.current?.pause();
    audio.current = null;
    setSpeaking(false);
  }

  function speakBrowser(text: string, my: number, next: () => void) {
    if (!("speechSynthesis" in window)) {
      setError("Tu navegador no puede leer en voz alta.");
      setSpeaking(false);
      return;
    }
    const synth = window.speechSynthesis;
    const lang = document.documentElement.lang || "es-MX";
    const voice = pickVoice(lang);
    const chunks = toChunks(text);
    chunks.forEach((chunk, n) => {
      const u = new SpeechSynthesisUtterance(chunk);
      if (voice) u.voice = voice;
      u.lang = voice?.lang ?? (lang.startsWith("es") ? "es-MX" : lang);
      u.rate = 0.98;
      if (n === chunks.length - 1) u.onend = () => { if (session.current === my) next(); };
      u.onerror = (e) => {
        if (session.current !== my || e.error === "interrupted" || e.error === "canceled") return;
        setError("No se pudo reproducir la voz.");
        stop();
      };
      synth.speak(u);
    });
    // Chrome pausa las colas largas tras unos segundos; un resume() periódico lo evita.
    if (keepAlive.current) clearInterval(keepAlive.current);
    keepAlive.current = setInterval(() => { if (synth.speaking && !synth.paused) synth.resume(); }, 10_000);
  }

  async function play(i: number) {
    const root = document.getElementById(targetId);
    if (!root) return;
    const sections = getSections(root);
    stop();
    if (i >= sections.length) return;
    const my = session.current;
    setIndex(i);
    setError(null);
    setSpeaking(true);
    const next = () => { if (session.current === my) play(i + 1); };

    if (serverTts.current) {
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: sections[i], lang: document.documentElement.lang || "es-MX" }),
        });
        if (session.current !== my) return;
        if (res.ok) {
          const a = new Audio(URL.createObjectURL(await res.blob()));
          audio.current = a;
          a.onended = next;
          await a.play();
          return;
        }
      } catch {
        /* si falla el servicio, se usa la voz del navegador */
      }
      if (session.current !== my) return;
    }
    speakBrowser(sections[i], my, next);
  }
  return (
    <div className={styles.readAloudContainer} data-no-read>
      <button
        type="button"
        className={clsx(styles.readAloudButton, speaking && styles.readAloudButtonSpeaking)}
        onClick={() => (speaking ? stop() : play(index))}
        aria-pressed={speaking}
      >
        <SpeakerIcon />
        {speaking ? "Detener" : "Escuchar"}
      </button>
      {showSections && total > 1 && (
        <div className={styles.sectionControls}>
          <button type="button" className={styles.navButton} onClick={() => play(Math.max(0, index - 1))} disabled={index === 0} aria-label="Sección anterior">‹</button>
          <span className={styles.sectionCounter}>{index + 1} / {total}</span>
          <button type="button" className={styles.navButton} onClick={() => play(index + 1)} disabled={index >= total - 1} aria-label="Sección siguiente">›</button>
        </div>
      )}
      {error && <span className={styles.error} role="alert">{error}</span>}
    </div>
  );
}
