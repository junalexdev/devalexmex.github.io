import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { site } from "./site";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  updated?: string; // última revisión, ISO yyyy-mm-dd
  description: string;
  tags: string[];
  externalUrl?: string; // si el artículo vive en otro medio
  image?: string;       // portada, p. ej. /images/mi-articulo.jpg
  cta?: string;         // texto de la caja de contacto al final del artículo
  author: string;
};

export type Post = PostMeta & { html: string };

function readFile(slug: string) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, `${slug}.md`), "utf8");
  return matter(raw);
}

function toMeta(slug: string, data: Record<string, unknown>): PostMeta {
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? "1970-01-01"),
    updated: data.updated ? String(data.updated) : undefined,
    description: String(data.description ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    externalUrl: data.externalUrl ? String(data.externalUrl) : undefined,
    image: data.image ? String(data.image) : undefined,
    cta: data.cta ? String(data.cta) : undefined,
    author: data.author ? String(data.author) : site.name,
  };
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getAllPosts(): PostMeta[] {
  return getAllSlugs()
    .map((slug) => toMeta(slug, readFile(slug).data))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!getAllSlugs().includes(slug)) return null;
  const { data, content } = readFile(slug);
  const processed = await remark().use(html).process(content);
  return { ...toMeta(slug, data), html: processed.toString() };
}
