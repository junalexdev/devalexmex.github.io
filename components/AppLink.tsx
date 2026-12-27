import styles from "./AppLink.module.css";

/** Botón con contorno y flecha: "Ver en YouTube ↗". */
export default function AppLink({ href, label }: { href: string; label: string }) {
  const external = /^https?:/.test(href);
  return (
    <a
      className={styles.appLink}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {label} <span aria-hidden>{external ? "↗" : "→"}</span>
    </a>
  );
}
