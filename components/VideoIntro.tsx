"use client";

import { useState } from "react";
import styles from "./VideoIntro.module.css";

type Props = {
  title: string;
  /** ID de YouTube (lo que va después de v= o youtu.be/). */
  youtubeId?: string;
  /** O un archivo propio en public/, p. ej. /videos/presentacion.mp4 */
  src?: string;
  /** Imagen de portada; si es YouTube y no hay, se usa la miniatura del video. */
  poster?: string;
  duration?: string; // texto visible, p. ej. "1:10"
};

/** Video con "fachada": no descarga nada hasta que la persona presiona play. */
export default function VideoIntro({ title, youtubeId, src, poster, duration }: Props) {
  const [playing, setPlaying] = useState(false);
  const ready = Boolean(youtubeId || src);
  const cover = poster ?? (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg` : undefined);

  if (playing && youtubeId) {
    return (
      <div className={styles.frame}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  if (playing && src) {
    return (
      <div className={styles.frame}>
        <video src={src} poster={cover} controls autoPlay playsInline preload="metadata" />
      </div>
    );
  }

  return (
    <div className={styles.frame}>
      {cover && <img className={styles.cover} src={cover} alt="" loading="lazy" />}
      <div className={styles.shade} />
      {ready ? (
        <button type="button" className={styles.play} onClick={() => setPlaying(true)} aria-label={`Reproducir: ${title}`}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5.5v13l11-6.5z" /></svg>
        </button>
      ) : (
        <div className={styles.placeholder}>
          <span className={styles.play} aria-hidden>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
          </span>
          <p>Aquí irá tu video de presentación</p>
          <small>Solo se ve en desarrollo · agrega youtubeId o src en lib/site.ts</small>
        </div>
      )}
      {ready && duration && <span className={styles.duration}>{duration}</span>}
    </div>
  );
}
