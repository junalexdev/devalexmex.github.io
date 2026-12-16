"use client";

import { useState } from "react";
import type { MediaItem } from "@/lib/site";
import { formatDate } from "./ArticleCard";
import styles from "./SectionMedia.module.css";

const PAGE = 9;

export default function SectionMedia({ items }: { items: MediaItem[] }) {
  const [visible, setVisible] = useState(PAGE);
  const sorted = [...items].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <>
      <div className={styles.masonryGrid}>
        {sorted.slice(0, visible).map((m) => (
          <a key={m.href + m.date} href={m.href} target="_blank" rel="noopener noreferrer" className={styles.mediaLink}>
            <time className={styles.date} dateTime={m.date}>{formatDate(m.date)}</time>
            <p className={styles.text}>{m.text}</p>
            <div className={styles.bottom}>
              <span className={styles.tag}>{m.type}</span>
              <svg className={styles.externalIcon} width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
                <path d="M4.5 1.5h6v6M10.5 1.5L4 8M8.5 7v3.5h-7v-7H5" />
              </svg>
            </div>
          </a>
        ))}
      </div>
      {visible < sorted.length && (
        <button type="button" className="buttonLoadMore" onClick={() => setVisible((v) => v + PAGE)}>
          Cargar más
        </button>
      )}
    </>
  );
}
