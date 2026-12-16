import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadAloud from "@/components/ReadAloud";
import { formatDate } from "@/components/ArticleCard";
import { getAllSlugs, getPost } from "@/lib/posts";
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
    title: post.title,
    description: post.description,
    alternates: { canonical: `/${post.slug}` },
    openGraph: {
      type: "article", title: post.title, description: post.description, publishedTime: post.date,
      ...(post.image ? { images: [post.image] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <Link href="/#writing" className={styles.back}>
        <span aria-hidden>←</span> Inicio
      </Link>
      <main id="main" className={styles.article}>
        {post.image && (
          <div className={styles.cover}>
            <Image src={post.image} alt="" fill priority sizes="(max-width: 900px) 100vw, 750px" />
          </div>
        )}
        <div className={styles.meta} data-no-read>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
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
      </main>
    </>
  );
}
