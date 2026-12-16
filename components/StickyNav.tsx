"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import styles from "./StickyNav.module.css";

type Item = { id: string; label: string };

export default function StickyNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className={styles.stickyNav} aria-label="Navegación principal">
      <ul>
        {items.map(({ id, label }) => (
          <li key={id} className="smallText">
            <a href={`#${id}`} className={clsx(styles.navItem, active === id && styles.active)} aria-current={active === id}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
