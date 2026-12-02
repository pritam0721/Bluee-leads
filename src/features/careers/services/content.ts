import path from "path";
import { readMarkdownDirectory, readMarkdownFile } from "@/lib/markdown-content";
import type { Job } from "../types";

const contentDirectory = path.join(process.cwd(), "src", "features", "careers", "content");

export function getAllJobs(): Job[] {
  return readMarkdownDirectory<Job>(contentDirectory);
}

export function getJobBySlug(slug: string): Job | null {
  return readMarkdownFile<Job>(contentDirectory, `${slug}.md`);
}
