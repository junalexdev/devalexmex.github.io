import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadAloud from "@/components/ReadAloud";
import { formatDate } from "@/components/ArticleCard";
import { getAllSlugs, getPost } from "@/lib/posts";
import { site, whatsappLink } from "@/lib/site";
import styles from "./page.module.css";

export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: { absolute: post.title }, // completo en Google, sin el nombre al final
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/${post.slug}` },
    openGraph: {
      type: "article", title: post.title, description: post.description, publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      ...(post.image ? { images: [{ url: post.image, width: 1200, height: 675, alt: post.title }] } : {}),
    },
    ...(post.image ? { twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [post.image] } } : {}),
  };
}

export default async function ArticlePage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const url = `${site.url}/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "es-MX",
    keywords: post.tags.join(", "),
    mainEntityOfPage: url,
    url,
    image: `${site.url}${post.image ?? site.about.photo ?? "/images/logo.jpg"}`,
    author: { "@type": "Person", "@id": `${site.url}/#person`, name: "Alexander Atarama", url: site.url },
    publisher: {
      "@type": "Organization", "@id": `${site.url}/#business`, name: "SoftHard México",
      logo: { "@type": "ImageObject", url: `${site.url}/images/logo.jpg` },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href="/#writing" className={styles.back}>
        <span aria-hidden>←</span> Inicio
      </Link>
      <main id="main" className={styles.article}>
        {post.image && (
          <div className={styles.cover}>
            <Image src={post.image} alt={post.title} fill priority sizes="(max-width: 900px) 100vw, 750px" />
          </div>
        )}
        <div className={styles.meta} data-no-read>
          <span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated && post.updated !== post.date && (
              <span className={styles.updated}> · Actualizado el <time dateTime={post.updated}>{formatDate(post.updated)}</time></span>
            )}
          </span>
          <span className={styles.metaRight}>
            {post.externalUrl && (
              <a href={post.externalUrl} className={styles.source} target="_blank" rel="noopener noreferrer">Fuente</a>
            )}
            <span className={styles.author}>{post.author}</span>
          </span>
        </div>
        <div id="article-body">
          <h1 className={styles.title}>{post.title}</h1>
          <ReadAloud targetId="article-body" showSections />
          <div className={styles.markdown} dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
        <aside className={styles.cta} data-no-read aria-labelledby="cta-title">
          <p id="cta-title" className={styles.ctaTitle}>¿Quieres información completa para tu negocio?</p>
          <p className={styles.ctaText}>
            {post.cta ?? "Escríbeme y te explico, sin compromiso, cómo aplicar esto en tu caso."}
          </p>
          <a
            className={styles.ctaButton}
            href={whatsappLink(`Hola Alexander, leí tu artículo "${post.title}" y quiero más información.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escríbeme por WhatsApp <span aria-hidden>↗</span>
          </a>
          <p className={styles.ctaNote}>Atiendo en todo México y el mundo, de forma remota · Respuesta directa conmigo</p>
        </aside>
      </main>
    </>
  );
}
