"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowUpRight } from "lucide-react";
import type { JournalPost } from "@/lib/journal";

export default function JournalFilterList({ posts }: { posts: JournalPost[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  const tags = useMemo(() => {
    const collected = new Set<string>(["All"]);
    posts.forEach((p) => p.tags.forEach((t) => collected.add(t)));
    return Array.from(collected);
  }, [posts]);

  const filtered = posts.filter((post) => {
    const matchesQuery =
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase());
    const matchesTag =
      activeTag === "All" ||
      post.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase());
    return matchesQuery && matchesTag;
  });

  return (
    <div className="space-y-12">
      {/* Search and Tag Filters Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-card bg-surface border border-border">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search articles by title or keyword..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-pill bg-bg border border-border text-sm text-text placeholder:text-text-faint outline-none focus:border-accent transition-colors"
          />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-1.5">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`mono-label text-[11px] px-3 py-1.5 rounded-chip transition-all ${
                activeTag === tag
                  ? "bg-accent text-white shadow-glow-sm"
                  : "bg-bg text-text-muted hover:text-text border border-border"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Posts List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/journal/${post.slug}`}
            data-cursor="Read"
            className="group rounded-card bg-surface hover:bg-surface-hover p-6 border border-border flex flex-col justify-between transition-all duration-300 ease-spring hover:-translate-y-1 shadow-dark"
          >
            <div>
              <div className="relative w-full aspect-[16/10] rounded-img overflow-hidden bg-bg mb-6 border border-border/50">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 ease-spring group-hover:scale-[1.04]"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="mono-label text-[10px] px-2.5 py-1 rounded-pill bg-bg/90 backdrop-blur-md text-text border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-text-faint font-mono mb-2">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              <h3 className="text-xl font-medium text-text group-hover:text-accent transition-colors leading-snug mb-3">
                {post.title}
              </h3>

              <p className="text-sm text-text-muted line-clamp-2 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-6 mt-4 border-t border-border/40 flex items-center justify-between text-xs font-mono text-text group-hover:text-accent transition-colors">
              <span className="uppercase tracking-wider">Read Article</span>
              <ArrowUpRight className="w-4 h-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full py-16 text-center rounded-card bg-surface border border-border">
            <p className="text-text-muted text-lg">No articles found matching &ldquo;{query}&rdquo;.</p>
          </div>
        )}
      </div>
    </div>
  );
}
