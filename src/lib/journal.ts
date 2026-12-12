import fs from "fs/promises";
import path from "path";

export interface JournalGalleryImage {
  url: string;
  caption?: string;
}

export interface JournalPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  tags: string[];
  coverImage: string;
  excerpt: string;
  content: string;
  images?: JournalGalleryImage[];
  imageLayout?: "auto" | "grid";
}

const JOURNAL_FILE_PATH = path.join(process.cwd(), "content", "journal.json");

export async function getJournalPosts(): Promise<JournalPost[]> {
  try {
    const raw = await fs.readFile(JOURNAL_FILE_PATH, "utf-8");
    const posts = JSON.parse(raw) as JournalPost[];
    return Array.isArray(posts) ? posts : [];
  } catch (err) {
    console.error("Failed to read journal.json:", err);
    return [];
  }
}

export async function getJournalPostBySlug(slug: string): Promise<JournalPost | undefined> {
  const posts = await getJournalPosts();
  return posts.find((post) => post.slug === slug);
}

export async function saveJournalPosts(posts: JournalPost[]): Promise<void> {
  await fs.writeFile(JOURNAL_FILE_PATH, JSON.stringify(posts, null, 2), "utf-8");
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}
