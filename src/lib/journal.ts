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

async function commitFileToGitHub(
  repoPath: string,
  base64Content: string,
  commitMessage: string
): Promise<boolean> {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO || "RihalAhmed/rihalahmedportfolio";
  const branch = process.env.GITHUB_BRANCH || "main";
  if (!token) return false;

  const apiUrl = `https://api.github.com/repos/${repo}/contents/${repoPath}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
  };

  let sha: string | undefined;
  const existingRes = await fetch(`${apiUrl}?ref=${branch}`, { headers });
  if (existingRes.ok) {
    const existingData = await existingRes.json();
    sha = existingData.sha;
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: commitMessage,
      content: base64Content,
      branch,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`GitHub publish failed: ${putRes.status} ${errText}`);
  }
  return true;
}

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

export async function saveJournalPosts(posts: JournalPost[]): Promise<{ mode: "local" | "github" }> {
  const jsonString = JSON.stringify(posts, null, 2);

  try {
    await fs.writeFile(JOURNAL_FILE_PATH, jsonString, "utf-8");
    return { mode: "local" };
  } catch (err: any) {
    if (err?.code === "EROFS" || err?.code === "EACCES" || err?.code === "EPERM") {
      const committed = await commitFileToGitHub(
        "content/journal.json",
        Buffer.from(jsonString, "utf-8").toString("base64"),
        "chore(journal): publish article update via Blog Studio Admin"
      );
      if (committed) {
        return { mode: "github" };
      }
      throw new Error(
        "This live Vercel environment is read-only. To publish directly from Vercel, add GITHUB_TOKEN in Vercel Environment Variables, or publish from your local studio (localhost:3000/admin) and push."
      );
    }
    throw err;
  }
}

export async function saveUploadedImage(
  filename: string,
  buffer: Buffer
): Promise<{ url: string; mode: "local" | "github" }> {
  const uploadDir = path.join(process.cwd(), "public", "images", "journal");
  const targetPath = path.join(uploadDir, filename);
  const publicUrl = `/images/journal/${filename}`;

  try {
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(targetPath, buffer);
    return { url: publicUrl, mode: "local" };
  } catch (err: any) {
    if (err?.code === "EROFS" || err?.code === "EACCES" || err?.code === "EPERM") {
      const committed = await commitFileToGitHub(
        `public/images/journal/${filename}`,
        buffer.toString("base64"),
        `chore(journal): upload blog image ${filename}`
      );
      if (committed) {
        return {
          url: `https://raw.githubusercontent.com/${
            process.env.GITHUB_REPO || "RihalAhmed/rihalahmedportfolio"
          }/${process.env.GITHUB_BRANCH || "main"}/public/images/journal/${filename}`,
          mode: "github",
        };
      }
      throw new Error(
        "Image uploads on Vercel require GITHUB_TOKEN in Vercel Environment Variables, or run locally at localhost:3000/admin."
      );
    }
    throw err;
  }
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
