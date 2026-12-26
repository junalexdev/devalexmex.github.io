import Image from "next/image";
import { type site, whatsappLink } from "@/lib/site";
import styles from "./BookSection.module.css";

type Book = typeof site.book;

const STATUS: Record<Book["status"], string> = {
  publicado: "Ya disponible",
  preventa: "En preventa",
  proximamente: "Próximamente",
};

/** Portada + descripción + botones de compra. Sin título muestra un ejemplo (solo en desarrollo). */
export default function BookSection({ book, author }: { book: Book; author: string }) {
  const empty = !book.title;
  const title = book.title || "Título de tu libro";
  const subtitle = book.subtitle || (empty ? "Subtítulo que explica de qué trata" : "");
  const paragraphs = book.paragraphs.length
    ? book.paragraphs
    : ["Aquí va la descripción de tu libro: de qué trata, para quién es y qué problema le resuelve al lector. Llena los datos en lib/site.ts (book)."];
  const learn = book.learn.length ? book.learn : empty ? ["Primer aprendizaje clave", "Segundo aprendizaje clave", "Tercer aprendizaje clave"] : [];
  const { details } = book;
  const published = book.status === "publicado";
  // Mientras no esté a la venta, el botón invita a pedir aviso por WhatsApp.
  const mainCtas = book.ctas.length
    ? book.ctas
    : empty
      ? [{ label: "Comprar el libro", href: "#libro" }]
      : published
        ? []
        : [{ label: "Avísame cuando salga", href: whatsappLink(`Hola Alexander, avísame cuando salga tu libro "${title}".`) }];
  const ctas = book.preview ? [...mainCtas, { label: "Lee un capítulo gratis", href: book.preview }] : mainCtas;
  const facts = [
    details.formats.length ? details.formats.join(" · ") : "",
    details.pages ? `${details.pages} páginas` : "",
    details.published ? `${published ? "Publicado en" : "Sale en"} ${new Date(`${details.published}T12:00:00`).getFullYear()}` : "",
    details.isbn ? `ISBN ${details.isbn}` : "",
  ].filter(Boolean);

  return (
    <div className={styles.grid}>
      <div className={styles.coverWrap}>
        <div className={styles.cover}>
          {book.cover ? (
            <Image src={book.cover} alt={`Portada del libro ${title}, de ${author}`} fill sizes="(max-width: 768px) 60vw, 300px" />
          ) : (
            <div className={styles.fakeCover} aria-hidden>
              <span className={styles.fakeKicker}>{author}</span>
              <span className={styles.fakeTitle}>{title}</span>
              <span className={styles.fakeBrand}>SoftHard México</span>
            </div>
          )}
        </div>
      </div>

      <div className={styles.copy}>
        <p className={styles.status}>{STATUS[book.status]}</p>
        <h3 className={styles.title}>{title}</h3>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {paragraphs.map((p, i) => <p key={i} className={styles.text}>{p}</p>)}

        {learn.length > 0 && (
          <>
            <p className={styles.learnTitle}>Lo que vas a aprender</p>
            <ul className={styles.learn}>
              {learn.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </>
        )}

        <div className={styles.actions}>
          {ctas.map((c, i) => (
            <a
              key={c.label}
              href={c.href}
              className={i === 0 ? styles.primary : styles.secondary}
              {...(/^https?:/.test(c.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {c.label} <span aria-hidden>{c.href.startsWith("/") ? "→" : "↗"}</span>
            </a>
          ))}
        </div>

        {facts.length > 0 && <p className={styles.facts}>{facts.join("  ·  ")}</p>}
      </div>
    </div>
  );
}
