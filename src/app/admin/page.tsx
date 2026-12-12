"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Plus,
  Upload,
  Trash2,
  Eye,
  Edit3,
  ArrowUpRight,
  Image as ImageIcon,
  Check,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Heading2,
  List,
  Loader2,
  X,
} from "lucide-react";
import type { JournalPost, JournalGalleryImage } from "@/lib/journal";

const SUGGESTED_TAGS = [
  "Design",
  "Business",
  "Agency",
  "AI",
  "Engineering",
  "Horology",
  "Notes",
];

export default function BlogAdminPage() {
  const [posts, setPosts] = useState<JournalPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Editor state
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>(["Notes"]);
  const [customTag, setCustomTag] = useState("");
  const [galleryImages, setGalleryImages] = useState<JournalGalleryImage[]>([]);
  const [imageLayout, setImageLayout] = useState<"auto" | "grid">("auto");
  const [showPreview, setShowPreview] = useState(false);
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);

  const storyRef = useRef<HTMLTextAreaElement>(null);

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/journal", { cache: "no-store" });
      const data = await res.json();
      if (Array.isArray(data.posts)) {
        setPosts(data.posts);
      }
    } catch {
      showNotice("error", "Could not load existing articles.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const showNotice = (type: "success" | "error", text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => {
      setStatusMessage((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  };

  const resetForm = () => {
    setEditingSlug(null);
    setTitle("");
    setSubtitle("");
    setCoverImage("");
    setContent("");
    setTags(["Notes"]);
    setCustomTag("");
    setGalleryImages([]);
    setImageLayout("auto");
    setShowPreview(false);
  };

  const loadPostForEdit = (post: JournalPost) => {
    setEditingSlug(post.slug);
    setTitle(post.title);
    setSubtitle(post.subtitle || post.excerpt || "");
    setCoverImage(post.coverImage || "");
    setContent(post.content || "");
    setTags(post.tags && post.tags.length > 0 ? post.tags : ["Notes"]);
    setGalleryImages(post.images || []);
    setImageLayout(post.imageLayout === "grid" ? "grid" : "auto");
    setShowPreview(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const uploadFiles = async (files: FileList | null): Promise<string[]> => {
    if (!files || files.length === 0) return [];
    const formData = new FormData();
    Array.from(files).forEach((f) => formData.append("files", f));

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Upload failed");
    }
    return data.urls || [];
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingCover(true);
    try {
      const urls = await uploadFiles(files);
      if (urls[0]) {
        setCoverImage(urls[0]);
        showNotice("success", "Cover image uploaded.");
      }
    } catch (err: any) {
      showNotice("error", err.message || "Failed to upload cover image.");
    } finally {
      setUploadingCover(false);
      e.target.value = "";
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingGallery(true);
    try {
      const urls = await uploadFiles(files);
      if (urls.length > 0) {
        setGalleryImages((prev) => [
          ...prev,
          ...urls.map((url) => ({ url, caption: "" })),
        ]);
        showNotice(
          "success",
          `${urls.length} ${urls.length === 1 ? "photo" : "photos"} added and ready to auto-place.`
        );
      }
    } catch (err: any) {
      showNotice("error", err.message || "Failed to upload images.");
    } finally {
      setUploadingGallery(false);
      e.target.value = "";
    }
  };

  const moveGalleryImage = (index: number, direction: -1 | 1) => {
    const nextIdx = index + direction;
    if (nextIdx < 0 || nextIdx >= galleryImages.length) return;
    const copy = [...galleryImages];
    const temp = copy[index];
    copy[index] = copy[nextIdx];
    copy[nextIdx] = temp;
    setGalleryImages(copy);
  };

  const updateCaption = (index: number, caption: string) => {
    setGalleryImages((prev) =>
      prev.map((img, i) => (i === index ? { ...img, caption } : img))
    );
  };

  const removeGalleryImage = (index: number) => {
    setGalleryImages((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleTag = (tag: string) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const addCustomTag = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customTag.trim();
    if (!cleaned) return;
    if (!tags.includes(cleaned)) {
      setTags((prev) => [...prev, cleaned]);
    }
    setCustomTag("");
  };

  const insertHelperText = (snippet: string) => {
    const el = storyRef.current;
    if (!el) {
      setContent((prev) => (prev ? `${prev}\n\n${snippet}` : snippet));
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const nextValue = content.slice(0, start) + snippet + content.slice(end);
    setContent(nextValue);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    }, 10);
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      showNotice("error", "Please enter both a title and your article story.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        originalSlug: editingSlug,
        title: title.trim(),
        subtitle: subtitle.trim(),
        excerpt: subtitle.trim(),
        coverImage: coverImage.trim(),
        content: content.trim(),
        tags: tags.length > 0 ? tags : ["Notes"],
        images: galleryImages,
        imageLayout,
      };

      const res = await fetch("/api/journal", {
        method: editingSlug ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not save article.");
      }

      setPosts(data.posts || []);
      showNotice(
        "success",
        editingSlug
          ? "Changes saved! Your updated post is live."
          : "Published! Your new blog post is now live."
      );
      resetForm();
    } catch (err: any) {
      showNotice("error", err.message || "Failed to publish post.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    try {
      const res = await fetch(`/api/journal?slug=${encodeURIComponent(slug)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete post.");
      }
      setPosts(data.posts || []);
      setConfirmDeleteSlug(null);
      if (editingSlug === slug) resetForm();
      showNotice("success", "Post deleted.");
    } catch (err: any) {
      showNotice("error", err.message || "Could not delete post.");
    }
  };

  const previewBlocks = content.split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="min-h-screen pt-28 pb-24 px-6 md:px-12 bg-bg">
      <div className="max-w-content mx-auto space-y-10">
        {/* Top Studio Bar */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
          <div className="space-y-2">
            <span className="mono-label text-accent">Blog Studio Admin</span>
            <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-text">
              {editingSlug ? "Edit Article" : "Write & Publish a Blog Post"}
            </h1>
            <p className="text-sm text-text-muted">
              Add your title, story, and photos — uploaded images are automatically placed into a clean editorial layout.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {editingSlug && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-pill bg-surface border border-border text-text hover:bg-surface-hover text-xs font-mono uppercase cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-accent" />
                <span>New Post</span>
              </button>
            )}
            <Link
              href="/journal"
              target="_blank"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-pill bg-surface border border-border text-text hover:border-accent text-xs font-mono uppercase transition-colors"
            >
              <span>View Live Journal</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
            </Link>
          </div>
        </header>

        {/* Status Feedback Toast */}
        {statusMessage && (
          <div
            className={`p-4 rounded-card border flex items-center justify-between text-sm ${
              statusMessage.type === "success"
                ? "bg-green-500/10 border-green-500/30 text-green-300"
                : "bg-red-500/10 border-red-500/30 text-red-300"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {statusMessage.type === "success" ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <X className="w-4 h-4 text-red-400" />
              )}
              <span>{statusMessage.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusMessage(null)}
              className="text-xs opacity-70 hover:opacity-100"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Main Grid: Editor + Existing Articles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 cols: Simple Publisher Form or Live Preview */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <div className="inline-flex p-1 rounded-pill bg-surface border border-border">
                <button
                  type="button"
                  onClick={() => setShowPreview(false)}
                  className={`px-4 py-1.5 rounded-pill text-xs font-mono uppercase transition-colors cursor-pointer ${
                    !showPreview ? "bg-accent text-white" : "text-text-muted hover:text-text"
                  }`}
                >
                  Write & Upload
                </button>
                <button
                  type="button"
                  onClick={() => setShowPreview(true)}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-pill text-xs font-mono uppercase transition-colors cursor-pointer ${
                    showPreview ? "bg-accent text-white" : "text-text-muted hover:text-text"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview Layout</span>
                </button>
              </div>
            </div>

            {showPreview ? (
              /* Clean Live Preview */
              <div className="rounded-card bg-surface border border-border p-6 md:p-10 space-y-6 shadow-dark">
                <div className="flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="mono-label text-[10px] px-2.5 py-1 rounded-pill bg-accent/15 text-accent border border-accent/25"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h2 className="text-3xl md:text-4xl font-medium text-text leading-tight">
                  {title || "Your Article Title Appears Here"}
                </h2>
                {subtitle && (
                  <p className="text-base md:text-lg text-text-muted leading-relaxed">
                    {subtitle}
                  </p>
                )}

                {coverImage && (
                  <div className="rounded-img overflow-hidden border border-border aspect-[16/9] bg-bg">
                    <img
                      src={coverImage}
                      alt="Cover preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="space-y-5 pt-2">
                  {previewBlocks.length === 0 ? (
                    <p className="text-text-faint italic">Start writing your story to preview it here...</p>
                  ) : (
                    previewBlocks.map((b, i) => {
                      const imgForSlot =
                        imageLayout === "auto" && galleryImages[i]
                          ? galleryImages[i]
                          : null;
                      return (
                        <div key={i} className="space-y-4">
                          {b.startsWith("### ") || b.startsWith("## ") ? (
                            <h3 className="text-xl font-medium text-text pt-2">
                              {b.replace(/^#{2,3}\s*/, "")}
                            </h3>
                          ) : (
                            <p className="text-text-muted leading-relaxed whitespace-pre-line">
                              {b}
                            </p>
                          )}
                          {imgForSlot && (
                            <div className="rounded-img overflow-hidden border border-border bg-bg">
                              <img
                                src={imgForSlot.url}
                                alt={imgForSlot.caption || "Preview photo"}
                                className="w-full max-h-[420px] object-cover"
                              />
                              {imgForSlot.caption && (
                                <p className="p-2 text-xs font-mono text-text-faint text-center">
                                  {imgForSlot.caption}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}

                  {imageLayout === "grid" && galleryImages.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      {galleryImages.map((img, i) => (
                        <div
                          key={i}
                          className="rounded-img overflow-hidden border border-border bg-bg"
                        >
                          <img
                            src={img.url}
                            alt={img.caption || "Gallery preview"}
                            className="w-full aspect-[4/3] object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Simple Non-Technical Form */
              <form
                onSubmit={handlePublish}
                className="rounded-card bg-surface border border-border p-6 md:p-8 space-y-6 shadow-dark"
              >
                {/* 1. Cover Image Upload */}
                <div className="space-y-2.5">
                  <label className="block text-sm font-medium text-text">
                    1. Cover Image
                  </label>
                  <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                    <label className="flex-1 flex flex-col items-center justify-center gap-2 p-6 rounded-img border border-dashed border-border hover:border-accent bg-bg/60 cursor-pointer transition-colors text-center">
                      {uploadingCover ? (
                        <Loader2 className="w-6 h-6 text-accent animate-spin" />
                      ) : (
                        <Upload className="w-6 h-6 text-accent" />
                      )}
                      <span className="text-sm text-text font-medium">
                        {uploadingCover
                          ? "Uploading cover photo..."
                          : coverImage
                          ? "Click to replace cover image"
                          : "Click to upload a cover photo"}
                      </span>
                      <span className="text-xs text-text-faint">
                        PNG, JPG, or WEBP
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCoverUpload}
                        className="hidden"
                      />
                    </label>

                    {coverImage && (
                      <div className="relative w-full sm:w-48 aspect-[16/10] rounded-img overflow-hidden border border-border bg-bg shrink-0">
                        <img
                          src={coverImage}
                          alt="Cover thumbnail"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setCoverImage("")}
                          aria-label="Remove cover image"
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/80 text-white flex items-center justify-center hover:bg-accent transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Title */}
                <div className="space-y-2">
                  <label htmlFor="blog-title" className="block text-sm font-medium text-text">
                    2. Blog Title
                  </label>
                  <input
                    id="blog-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., How we redesigned a Swiss watch brand in 7 days"
                    className="w-full px-4 py-3.5 rounded-img bg-bg border border-border text-text placeholder:text-text-faint text-base outline-none focus:border-accent transition-colors"
                  />
                </div>

                {/* 3. Short Description / Subtitle */}
                <div className="space-y-2">
                  <label htmlFor="blog-subtitle" className="block text-sm font-medium text-text">
                    3. Short Description
                  </label>
                  <input
                    id="blog-subtitle"
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="One quick sentence summarizing the post for cards and readers..."
                    className="w-full px-4 py-3 rounded-img bg-bg border border-border text-text placeholder:text-text-faint text-sm outline-none focus:border-accent transition-colors"
                  />
                </div>

                {/* 4. Auto-Placed Photos inside the Blog */}
                <div className="space-y-3 p-5 rounded-img bg-bg border border-border">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="block text-sm font-medium text-text">
                        4. Article Photos (Auto-Placed)
                      </span>
                      <span className="text-xs text-text-muted">
                        Upload as many photos as you like — we&apos;ll arrange them inside the blog automatically.
                      </span>
                    </div>

                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-accent hover:bg-accent-strong text-white text-xs font-medium cursor-pointer shrink-0 transition-colors">
                      {uploadingGallery ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <ImageIcon className="w-3.5 h-3.5" />
                      )}
                      <span>{uploadingGallery ? "Uploading..." : "Add Photos"}</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleGalleryUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Placement style choice */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setImageLayout("auto")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-chip text-xs font-mono transition-colors cursor-pointer ${
                        imageLayout === "auto"
                          ? "bg-accent/20 text-accent border border-accent/40"
                          : "bg-surface text-text-muted border border-border hover:text-text"
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Auto-Place Throughout Story</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageLayout("grid")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-chip text-xs font-mono transition-colors cursor-pointer ${
                        imageLayout === "grid"
                          ? "bg-accent/20 text-accent border border-accent/40"
                          : "bg-surface text-text-muted border border-border hover:text-text"
                      }`}
                    >
                      <span>Group Together as Gallery Grid</span>
                    </button>
                  </div>

                  {galleryImages.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {galleryImages.map((img, idx) => (
                        <div
                          key={`${img.url}-${idx}`}
                          className="p-3 rounded-img bg-surface border border-border space-y-2.5"
                        >
                          <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-bg">
                            <img
                              src={img.url}
                              alt={`Upload ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-2 right-2 flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => moveGalleryImage(idx, -1)}
                                disabled={idx === 0}
                                aria-label="Move earlier"
                                className="w-6 h-6 rounded-full bg-black/75 text-white flex items-center justify-center disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => moveGalleryImage(idx, 1)}
                                disabled={idx === galleryImages.length - 1}
                                aria-label="Move later"
                                className="w-6 h-6 rounded-full bg-black/75 text-white flex items-center justify-center disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeGalleryImage(idx)}
                                aria-label="Remove photo"
                                className="w-6 h-6 rounded-full bg-red-600/90 text-white flex items-center justify-center cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <input
                            type="text"
                            value={img.caption || ""}
                            onChange={(e) => updateCaption(idx, e.target.value)}
                            placeholder="Optional photo caption..."
                            className="w-full px-3 py-1.5 rounded-lg bg-bg border border-border text-xs text-text placeholder:text-text-faint outline-none focus:border-accent"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 5. Article Story / Body */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="blog-content" className="block text-sm font-medium text-text">
                      5. Full Story / Body
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => insertHelperText("\n\n### New Section Title\n\n")}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-chip bg-bg border border-border text-[11px] font-mono text-text-muted hover:text-accent cursor-pointer"
                      >
                        <Heading2 className="w-3 h-3" />
                        <span>+ Heading</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => insertHelperText("\n\n• Point one\n• Point two")}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-chip bg-bg border border-border text-[11px] font-mono text-text-muted hover:text-accent cursor-pointer"
                      >
                        <List className="w-3 h-3" />
                        <span>+ List</span>
                      </button>
                    </div>
                  </div>
                  <textarea
                    ref={storyRef}
                    id="blog-content"
                    required
                    rows={11}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write naturally here. Leave a blank line between paragraphs — your uploaded photos will automatically flow between them."
                    className="w-full px-4 py-3.5 rounded-img bg-bg border border-border text-text placeholder:text-text-faint text-sm md:text-base leading-relaxed outline-none focus:border-accent transition-colors"
                  />
                </div>

                {/* 6. Topics / Tags */}
                <div className="space-y-2.5">
                  <label className="block text-sm font-medium text-text">
                    6. Topics
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(new Set([...SUGGESTED_TAGS, ...tags])).map((tag) => {
                      const active = tags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`mono-label text-[11px] px-3 py-1.5 rounded-pill transition-colors cursor-pointer ${
                            active
                              ? "bg-accent text-white"
                              : "bg-bg border border-border text-text-muted hover:text-text"
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex gap-2 pt-1 max-w-xs">
                    <input
                      type="text"
                      value={customTag}
                      onChange={(e) => setCustomTag(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          addCustomTag(e);
                        }
                      }}
                      placeholder="Add another topic..."
                      className="flex-1 px-3 py-1.5 rounded-pill bg-bg border border-border text-xs text-text placeholder:text-text-faint outline-none focus:border-accent"
                    />
                    <button
                      type="button"
                      onClick={addCustomTag}
                      className="px-3 py-1.5 rounded-pill bg-bg border border-border text-xs font-mono text-text-muted hover:text-accent cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Publish Action */}
                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-text-faint">
                    Publishes directly to your Journal and Homepage preview.
                  </p>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2.5 px-7 min-h-[50px] rounded-pill bg-accent hover:bg-accent-strong text-white font-medium text-sm shadow-glow-sm hover:shadow-glow transition-all cursor-pointer disabled:opacity-60"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Publishing...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{editingSlug ? "Save Changes" : "Publish Blog Post"}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right 4 cols: Published Posts Manager */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-text">
                Published Posts ({posts.length})
              </h2>
            </div>

            <div className="space-y-3">
              {loading ? (
                <div className="p-6 rounded-card bg-surface border border-border text-center text-sm text-text-muted">
                  Loading posts...
                </div>
              ) : posts.length === 0 ? (
                <div className="p-6 rounded-card bg-surface border border-border text-center text-sm text-text-muted">
                  No blog posts yet. Publish your first one on the left!
                </div>
              ) : (
                posts.map((post) => (
                  <div
                    key={post.slug}
                    className={`p-4 rounded-card bg-surface border transition-colors space-y-3 ${
                      editingSlug === post.slug
                        ? "border-accent"
                        : "border-border hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-16 h-12 rounded-lg overflow-hidden bg-bg border border-border shrink-0">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-medium text-text line-clamp-2 leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-[11px] font-mono text-text-faint mt-1">
                          {post.date} • {post.readTime}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border/60 text-xs font-mono">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => loadPostForEdit(post)}
                          className="inline-flex items-center gap-1 text-text-muted hover:text-accent cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <Link
                          href={`/journal/${post.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-text-muted hover:text-text"
                        >
                          <span>View</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      </div>

                      {confirmDeleteSlug === post.slug ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleDelete(post.slug)}
                            className="text-red-400 hover:text-red-300 cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteSlug(null)}
                            className="text-text-faint hover:text-text cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteSlug(post.slug)}
                          aria-label={`Delete ${post.title}`}
                          className="inline-flex items-center gap-1 text-text-faint hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
