"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Button from "./Button";
import type { JournalPost } from "@/lib/journal";
import defaultJournalData from "../../content/journal.json";

export default function JournalPreview({ posts }: { posts?: JournalPost[] }) {
  const sourcePosts = posts && posts.length > 0 ? posts : (defaultJournalData as JournalPost[]);
  const latestPosts = sourcePosts.slice(0, 3);

  return (
    <section className="w-full py-24 md:py-36 px-6 md:px-12 border-t border-border">
      <div className="max-w-content mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="space-y-3">
            <span className="mono-label text-accent">Studio Journal</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text">
              Thoughts on Craft & Code
            </h2>
            <p className="text-text-muted text-base max-w-md">
              Field notes on building with AI, agency lessons from the trenches, and the mechanics of modern web performance.
            </p>
          </div>
          <Button href="/journal" variant="secondary">
            Read all articles
          </Button>
        </div>

        {/* 3 Latest Posts as Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              data-cursor="Read"
              className="group rounded-card bg-surface hover:bg-surface-hover p-6 border border-border flex flex-col justify-between transition-all duration-300 ease-spring hover:-translate-y-1 shadow-dark"
            >
              <div>
                {/* Cover Image */}
                <div className="relative w-full aspect-[16/10] rounded-img overflow-hidden bg-bg mb-6 border border-border/50">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 ease-spring group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 400px"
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

                {/* Meta */}
                <div className="flex items-center gap-3 text-xs text-text-faint font-mono mb-2">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-medium text-text group-hover:text-accent transition-colors leading-snug mb-3">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-text-muted line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              {/* Read link arrow */}
              <div className="pt-6 mt-4 border-t border-border/40 flex items-center justify-between text-xs font-mono text-text group-hover:text-accent transition-colors">
                <span className="uppercase tracking-wider">Read Full Article</span>
                <ArrowUpRight className="w-4 h-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
