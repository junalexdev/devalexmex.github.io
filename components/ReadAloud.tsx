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

/** "Escuchar": lee en voz alta el elemento #targetId (servicio de voz o voz del navegador). */
export default function ReadAloud({ targetId, showSections = false }: { targetId: string; showSections?: boolean }) {
  const [speaking, setSpeaking] = useState(false);
  const [index, setIndex] = useState(0);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const serverTts = useRef<boolean | null>(null);
  const session = useRef(0); // invalida callbacks de lecturas anteriores

  useEffect(() => {
    const root = document.getElementById(targetId);
    if (root) setTotal(getSections(root).length);
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId]);

  function stop() {
    session.current++;
    window.speechSynthesis?.cancel();
    audio.current?.pause();
    audio.current = null;
    setSpeaking(false);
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

    if (serverTts.current !== false) {
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: sections[i] }),
        });
        if (session.current !== my) return;
        if (res.ok) {
          serverTts.current = true;
          const a = new Audio(URL.createObjectURL(await res.blob()));
          audio.current = a;
          a.onended = next;
          await a.play();
          return;
        }
        serverTts.current = false;
      } catch {
        serverTts.current = false;
      }
    }

    if (!("speechSynthesis" in window)) {
      setError("Tu navegador no puede leer en voz alta.");
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(sections[i]);
    u.lang = document.documentElement.lang || "es";
    u.onend = next;
    u.onerror = () => { if (session.current === my) setSpeaking(false); };
    window.speechSynthesis.speak(u);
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
