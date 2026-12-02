import path from "path";
import { readMarkdownDirectory, readMarkdownFile } from "@/lib/markdown-content";
import type { BlogPost } from "../types";

const contentDirectory = path.join(process.cwd(), "src", "features", "blogs", "content");

export function getAllBlogs(): BlogPost[] {
  return readMarkdownDirectory<BlogPost>(contentDirectory);
}

export function getBlogBySlug(slug: string): BlogPost | null {
  return readMarkdownFile<BlogPost>(contentDirectory, `${slug}.md`);
}
