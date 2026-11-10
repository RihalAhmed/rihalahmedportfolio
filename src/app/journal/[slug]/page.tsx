import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock, Calendar, User } from "lucide-react";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import CodeBlock from "@/components/CodeBlock";
import journalData from "../../../../content/journal.json";

interface JournalPostProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return journalData.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: JournalPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = journalData.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: `${post.title} — Journal`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      images: [{ url: post.coverImage }],
    },
  };
}

export default async function JournalPostPage({ params }: JournalPostProps) {
  const { slug } = await params;
  const post = journalData.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const related = journalData.filter((p) => p.slug !== slug).slice(0, 2);

  // Article JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "Rihal Ahmed",
      url: "https://rihal.design",
    },
    image: `https://rihal.design${post.coverImage}`,
  };

  return (
    <>
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="pt-28 md:pt-36 pb-24 px-6 md:px-12">
        <div className="max-w-content mx-auto">
          {/* Back link */}
          <div className="mb-10">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-text-muted hover:text-accent font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Journal</span>
            </Link>
          </div>

          {/* Article Header */}
          <header className="max-w-3xl space-y-6 mb-12">
            <div className="flex flex-wrap items-center gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="mono-label text-[11px] text-accent bg-accent/10 px-3 py-1 rounded-pill border border-accent/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text leading-[1.1]">
              {post.title}
            </h1>

            <p className="text-lg md:text-xl text-text-muted leading-relaxed">
              {post.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-border text-xs text-text-faint font-mono">
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-accent" />
                <span>Rihal Ahmed</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-accent" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-accent" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </header>

          {/* Cover Image */}
          <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-card overflow-hidden bg-bg border border-border shadow-dark mb-16">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1240px) 100vw, 1240px"
            />
          </div>

          {/* Main Content Layout: Sidebar + Prose */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Sidebar Table of Contents / Context */}
            <aside className="lg:col-span-4 sticky top-28 space-y-6 hidden lg:block">
              <div className="p-6 rounded-card bg-surface border border-border space-y-3 shadow-dark">
                <p className="mono-label text-text-faint">Author & Context</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-mono font-bold text-sm">
                    R
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text">Rihal Ahmed</p>
                    <p className="text-xs text-text-muted">Web Designer & Technologist</p>
                  </div>
                </div>
                <p className="text-xs text-text-muted leading-relaxed pt-2">
                  Founder of DevGrids Web Agency. Builds custom digital flagships with sub-second speeds.
                </p>
              </div>

              <div className="p-6 rounded-card bg-surface border border-border space-y-3">
                <p className="mono-label text-text-faint">Share Article</p>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                      post.title
                    )}&url=${encodeURIComponent(`https://rihal.design/journal/${post.slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label text-[11px] px-3 py-1.5 rounded-chip bg-bg border border-border hover:border-accent text-text transition-colors"
                  >
                    Share on X ↗
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      `https://rihal.design/journal/${post.slug}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label text-[11px] px-3 py-1.5 rounded-chip bg-bg border border-border hover:border-accent text-text transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </aside>

            {/* Article Prose Body */}
            <div className="lg:col-span-8 max-w-2xl text-text leading-relaxed space-y-8 text-base md:text-lg">
              {/* Parse sections cleanly */}
              <div className="prose-content space-y-6">
                <p className="text-lg md:text-xl font-normal text-text-muted leading-relaxed">
                  {post.content.split("\n\n")[0]}
                </p>

                <p className="text-base md:text-lg text-text-muted leading-relaxed">
                  {post.content.split("\n\n")[1]}
                </p>

                {/* Example code block inside post */}
                {post.slug === "how-i-build-custom-sites-faster-with-antigravity" && (
                  <CodeBlock
                    language="css"
                    code={`:root {
  --accent: #FF6A1A;
  --surface: #262626;
  --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --shadow-glow: 0 0 40px rgba(255, 106, 26, 0.35);
}`}
                  />
                )}

                {post.content
                  .split("\n\n")
                  .slice(2)
                  .map((paragraph, idx) => {
                    if (paragraph.startsWith("### ")) {
                      return (
                        <h2
                          key={idx}
                          className="text-2xl md:text-3xl font-medium tracking-tight text-text pt-6"
                        >
                          {paragraph.replace("### ", "")}
                        </h2>
                      );
                    }
                    if (paragraph.startsWith("```")) {
                      return null; // Handled by codeblock
                    }
                    return (
                      <p key={idx} className="text-text-muted leading-relaxed">
                        {paragraph}
                      </p>
                    );
                  })}
              </div>

              {/* End of article author signoff */}
              <div className="pt-12 mt-12 border-t border-border flex items-center justify-between">
                <div>
                  <p className="text-text font-medium text-sm">Have thoughts or questions?</p>
                  <p className="text-text-muted text-xs">Reach out on Twitter/X or book a call.</p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase text-accent hover:underline"
                >
                  <span>Start a conversation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="mt-28 pt-16 border-t border-border space-y-8">
              <span className="mono-label text-accent">Further Reading</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/journal/${p.slug}`}
                    className="p-6 rounded-card bg-surface hover:bg-surface-hover border border-border group transition-all duration-300 shadow-dark"
                  >
                    <span className="mono-label text-[10px] text-accent mb-2 block">
                      {p.readTime}
                    </span>
                    <h3 className="text-xl font-medium text-text group-hover:text-accent transition-colors mb-2">
                      {p.title}
                    </h3>
                    <p className="text-sm text-text-muted line-clamp-2">
                      {p.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}

