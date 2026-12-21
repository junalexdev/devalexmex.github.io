import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import styles from "./ArticleCard.module.css";

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
}

function ExternalIcon() {
  return (
    <svg className={styles.externalIcon} width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-label="(enlace externo)">
      <path d="M4.5 1.5h6v6M10.5 1.5L4 8M8.5 7v3.5h-7v-7H5" />
    </svg>
  );
}

/** Tarjeta de artículo con imagen opcional a la izquierda (1/3) y contenido (2/3). */
export default function ArticleCard({ post }: { post: PostMeta }) {
  const href = post.externalUrl ?? `/${post.slug}`;
  const ext = Boolean(post.externalUrl);
  return (
    <article className={styles.postLayout}>
      <div className={styles.imageContainer}>
        {post.image && (
          <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 330px" className={styles.image} />
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.author}>{post.author}</span>
          <time className={styles.date} dateTime={post.date}>{formatDate(post.date)}</time>
        </div>
        <h3 className={styles.title}>
          {ext ? (
            <a className={styles.link} href={href} target="_blank" rel="noopener noreferrer">{post.title}<ExternalIcon /></a>
          ) : (
            <Link className={styles.link} href={href}>{post.title}</Link>
          )}
        </h3>
        <p className={styles.description}>{post.description}</p>
        {/* Toda la tarjeta ya es un enlace (el del título); esto solo lo hace evidente. */}
        <span className={styles.readMore} aria-hidden>
          {ext ? "Leer en el medio original" : "Leer artículo completo"} <span className={styles.arrow}>→</span>
        </span>
      </div>
    </article>
  );
}
