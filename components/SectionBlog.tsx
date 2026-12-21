"use client";

import { useMemo, useState } from "react";
import ArticleCard from "./ArticleCard";
import type { PostMeta } from "@/lib/posts";
import styles from "./SectionBlog.module.css";

const PAGE = 5;

export default function SectionBlog({ posts, search = true }: { posts: PostMeta[]; search?: boolean }) {
  const [visible, setVisible] = useState(PAGE);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter((p) => `${p.title} ${p.description} ${p.tags.join(" ")}`.toLowerCase().includes(q));
  }, [posts, query]);

  const shown = query ? filtered : filtered.slice(0, visible);

  return (
    <>
      {search && (
      <div className={styles.searchContainer}>
        <label htmlFor="blog-search" className={styles.srOnly}>Buscar artículos</label>
        <span className={styles.searchIcon} aria-hidden />
        <input
          id="blog-search"
          type="search"
          className={styles.searchInput}
          placeholder="Buscar artículos…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      )}
      <div className={styles.blogPosts}>
        {shown.map((post) => (
          <div key={post.slug} className={styles.fadeInArticle}>
            <ArticleCard post={post} />
          </div>
        ))}
        {query && filtered.length === 0 && <p className={styles.noResults}>No hay artículos que coincidan.</p>}
      </div>
      {!query && visible < filtered.length && (
        <button type="button" className="buttonLoadMore" onClick={() => setVisible((v) => v + PAGE)}>
          Cargar más
        </button>
      )}
    </>
  );
}
