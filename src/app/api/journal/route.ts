import { NextResponse } from "next/server";
import {
  getJournalPosts,
  saveJournalPosts,
  slugifyTitle,
  estimateReadTime,
  type JournalPost,
} from "@/lib/journal";

export async function GET() {
  const posts = await getJournalPosts();
  return NextResponse.json({ posts });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const content = String(body.content || "").trim();

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and article story are required." },
        { status: 400 }
      );
    }

    const posts = await getJournalPosts();

    let slug = body.slug ? slugifyTitle(String(body.slug)) : slugifyTitle(title);
    if (!slug) slug = `post-${Date.now()}`;

    // Ensure unique slug
    let uniqueSlug = slug;
    let counter = 2;
    while (posts.some((p) => p.slug === uniqueSlug)) {
      uniqueSlug = `${slug}-${counter}`;
      counter += 1;
    }

    const subtitle =
      String(body.subtitle || "").trim() ||
      content.split("\n\n")[0]?.replace(/^#+\s*/, "").slice(0, 140) ||
      title;

    const excerpt =
      String(body.excerpt || "").trim() ||
      subtitle;

    const tags = Array.isArray(body.tags)
      ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
      : ["Notes"];

    const coverImage =
      String(body.coverImage || "").trim() ||
      (Array.isArray(body.images) && body.images[0]?.url) ||
      "/images/journal/design-cover.webp";

    const images = Array.isArray(body.images)
      ? body.images
          .filter((img: any) => img && typeof img.url === "string" && img.url.trim())
          .map((img: any) => ({
            url: img.url.trim(),
            caption: img.caption ? String(img.caption).trim() : "",
          }))
      : [];

    const newPost: JournalPost = {
      slug: uniqueSlug,
      title,
      subtitle,
      date: String(body.date || new Date().toISOString().split("T")[0]),
      readTime: estimateReadTime(content),
      tags: tags.length > 0 ? tags : ["Journal"],
      coverImage,
      excerpt,
      content,
      images,
      imageLayout: body.imageLayout === "grid" ? "grid" : "auto",
    };

    const updatedPosts = [newPost, ...posts];
    const saveResult = await saveJournalPosts(updatedPosts);

    return NextResponse.json({ post: newPost, posts: updatedPosts, mode: saveResult.mode }, { status: 201 });
  } catch (err: any) {
    console.error("Failed to create post:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to publish blog post." },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const targetSlug = String(body.originalSlug || body.slug || "").trim();

    if (!targetSlug) {
      return NextResponse.json({ error: "Post slug is required." }, { status: 400 });
    }

    const posts = await getJournalPosts();
    const index = posts.findIndex((p) => p.slug === targetSlug);

    if (index === -1) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    const existing = posts[index];
    const title = String(body.title ?? existing.title).trim();
    const content = String(body.content ?? existing.content).trim();
    const subtitle = String(body.subtitle ?? existing.subtitle).trim();
    const excerpt = String(body.excerpt ?? (subtitle || existing.excerpt)).trim();
    const tags = Array.isArray(body.tags)
      ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
      : existing.tags;
    const coverImage = String(body.coverImage ?? existing.coverImage).trim() || existing.coverImage;
    const images = Array.isArray(body.images)
      ? body.images
          .filter((img: any) => img && typeof img.url === "string" && img.url.trim())
          .map((img: any) => ({
            url: img.url.trim(),
            caption: img.caption ? String(img.caption).trim() : "",
          }))
      : existing.images || [];

    const updatedPost: JournalPost = {
      ...existing,
      title,
      subtitle,
      excerpt,
      content,
      date: String(body.date || existing.date),
      readTime: estimateReadTime(content),
      tags: tags.length > 0 ? tags : ["Journal"],
      coverImage,
      images,
      imageLayout: body.imageLayout === "grid" ? "grid" : "auto",
    };

    const updatedPosts = [...posts];
    updatedPosts[index] = updatedPost;
    const saveResult = await saveJournalPosts(updatedPosts);

    return NextResponse.json({ post: updatedPost, posts: updatedPosts, mode: saveResult.mode });
  } catch (err: any) {
    console.error("Failed to update post:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to update blog post." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");

    if (!slug) {
      return NextResponse.json({ error: "Post slug is required." }, { status: 400 });
    }

    const posts = await getJournalPosts();
    const updatedPosts = posts.filter((p) => p.slug !== slug);

    if (updatedPosts.length === posts.length) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    const saveResult = await saveJournalPosts(updatedPosts);
    return NextResponse.json({ posts: updatedPosts, mode: saveResult.mode });
  } catch (err: any) {
    console.error("Failed to delete post:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to delete blog post." },
      { status: 500 }
    );
  }
}
