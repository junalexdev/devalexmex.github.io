import type { Metadata } from "next";
import Link from "next/link";
import SectionBlog from "@/components/SectionBlog";
import { getAllPosts } from "@/lib/posts";
import styles from "./page.module.css";

export const revalidate = 300;

const title = "Artículos sobre páginas web y ciberseguridad";
const description =
  "Guías prácticas sobre páginas web, ciberseguridad y tecnología para negocios en México y en cualquier parte del mundo.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Alexander Atarama` },
  description,
  alternates: { canonical: "/escritos" },
  openGraph: { type: "website", title, description },
};

/** Todos los artículos, con buscador. La portada solo muestra los más recientes. */
export default function WritingPage() {
  const posts = getAllPosts();
  return (
    <>
      <Link href="/#writing" className={styles.back}>
        <span aria-hidden>←</span> Inicio
      </Link>
      <main id="main" className={styles.page}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.intro}>{description}</p>
        <SectionBlog posts={posts} />
      </main>
    </>
  );
}
