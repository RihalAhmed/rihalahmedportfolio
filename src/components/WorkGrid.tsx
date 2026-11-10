"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Button from "./Button";
import projectsData from "../../content/projects.json";

interface WorkGridProps {
  limit?: number;
  showFilters?: boolean;
}

export default function WorkGrid({ limit, showFilters = false }: WorkGridProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "E-Commerce", "SaaS / Web App", "Brand & Studio", "Agency & Tools"];

  const filtered = activeCategory === "All"
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase().split(" ")[0]));

  const displayProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section id="work" className="w-full py-24 md:py-36 px-6 md:px-12">
      <div className="max-w-content mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="space-y-3">
            <span className="mono-label text-accent">Selected Archives</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text">
              Featured Work
            </h2>
            <p className="text-text-muted text-base max-w-lg">
              Every project is custom-crafted from zero. No templates, no bloatware — only purpose-driven design and sub-second performance.
            </p>
          </div>

          {showFilters ? (
            /* Category filters */
            <div className="flex flex-wrap gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`mono-label text-[11px] px-3.5 py-2 rounded-chip transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-accent text-white shadow-glow-sm"
                      : "bg-surface hover:bg-surface-hover text-text-muted hover:text-text border border-border"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          ) : (
            <Button href="/work" variant="secondary">
              View all 6 case studies
            </Button>
          )}
        </div>

        {/* Projects 12-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {displayProjects.map((project, idx) => {
            // First project spans 2 columns as specified in DESIGN.md
            const isFirst = idx === 0 && !showFilters;

            return (
              <div
                key={project.id}
                className={`${isFirst ? "md:col-span-2" : "md:col-span-1"}`}
              >
                <Link
                  href={`/work/${project.slug}`}
                  data-cursor="View"
                  className="group block rounded-card bg-surface hover:bg-surface-hover p-6 md:p-8 border border-border transition-all duration-300 ease-spring hover:-translate-y-1 shadow-dark hover:shadow-glow-sm"
                >
                  {/* Card Image Area with 1.04 hover scale */}
                  <div
                    className={`relative w-full rounded-img overflow-hidden bg-bg mb-6 border border-border/50 ${
                      isFirst ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 ease-spring group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1200px"
                    />

                    {/* Gradient overlay on image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent opacity-60" />

                    {/* Highlight Metric Pill on image */}
                    <div className="absolute top-4 right-4 z-10">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-bg/85 backdrop-blur-md border border-border text-white text-xs font-mono font-medium shadow-sm">
                        <Sparkles className="w-3 h-3 text-accent" />
                        <span>{project.highlight}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Meta & Title */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3">
                        <span className="mono-label text-[11px] text-accent">
                          {project.category}
                        </span>
                        <span className="text-text-faint font-mono text-xs">•</span>
                        <span className="mono-label text-[11px] text-text-faint">
                          {project.year}
                        </span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-text group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-text-muted line-clamp-1">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Arrow circle indicator */}
                    <div className="w-10 h-10 rounded-full bg-bg border border-border flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-colors duration-300">
                      <ArrowUpRight className="w-4 h-4 text-text group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

