import clsx from "clsx";
import styles from "./Section.module.css";

export default function Section({
  id, children, className, padded = true, thin = false,
}: { id?: string; children: React.ReactNode; className?: string; padded?: boolean; thin?: boolean }) {
  return (
    <section id={id} className={clsx(styles.section, padded && styles.verticalPadding, thin && styles.thin, className)}>
      {children}
    </section>
  );
}
