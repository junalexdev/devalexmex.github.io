import clsx from "clsx";
import styles from "./AppLink.module.css";

/** Botón con contorno y flecha: "VER EN YOUTUBE →". */
export default function AppLink({ href, label, neutral = false }: { href: string; label: string; neutral?: boolean }) {
  const external = /^https?:/.test(href);
  return (
    <a
      className={clsx(styles.appLink, neutral && styles.neutral)}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {label}
      <span className={styles.icon} aria-hidden />
    </a>
  );
}
