import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface MarkdownDocument {
  slug: string;
  content?: string;
}

export function readMarkdownDirectory<T extends MarkdownDocument>(directory: string): T[] {
  if (!fs.existsSync(directory)) return [];
  return fs
    .readdirSync(directory)
    .filter((filename) => filename.endsWith(".md") || filename.endsWith(".mdx"))
    .map((filename) => readMarkdownFile<T>(directory, filename))
    .filter((document): document is T => document !== null);
}

export function readMarkdownFile<T extends MarkdownDocument>(directory: string, filename: string): T | null {
  const filePath = path.join(directory, filename);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const slug = filename.replace(/\.(md|mdx)$/, "");
  return { slug, ...data, content } as T;
}
