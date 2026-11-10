"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import projectsData from "../../content/projects.json";

export default function ArchedCarousel() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Take 5 projects to fan along the arc
  const fannedProjects = projectsData.slice(0, 5);

  // Geometric angles and vertical offsets for the convex arc
  const arcConfig = [
    { rotate: -15, y: 35, zIndex: 10 },
    { rotate: -7.5, y: 10, zIndex: 20 },
    { rotate: 0, y: 0, zIndex: 30 },
    { rotate: 7.5, y: 10, zIndex: 20 },
    { rotate: 15, y: 35, zIndex: 10 },
  ];

  return (
    <section className="relative w-full py-28 md:py-40 px-6 md:px-12 overflow-hidden bg-steel-bg border-y border-steel-border transition-colors duration-300">
      {/* Solid steel ambient highlight & radial warmth */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 25%, rgba(255, 255, 255, 0.07) 0%, transparent 70%)",
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-accent/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-content mx-auto flex flex-col items-center text-center relative z-10">
        {/* Section Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-steel-surface border border-steel-border mb-8 shadow-sm">
          <span className="mono-label text-accent font-semibold">Visual Gallery</span>
        </div>

        {/* Fanned Arc Carousel Container */}
        <div className="relative w-full max-w-5xl h-[280px] sm:h-[340px] md:h-[420px] flex items-center justify-center mb-12 sm:mb-16">
          {fannedProjects.map((project, idx) => {
            const config = arcConfig[idx] || { rotate: 0, y: 0, zIndex: 10 };
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                data-cursor="View"
                className="absolute transition-all duration-500 ease-spring"
                style={{
                  transform: `translateX(${(idx - 2) * 110}px) translateY(${
                    isHovered ? config.y - 24 : config.y
                  }px) rotate(${isHovered ? 0 : config.rotate}deg) scale(${
                    isHovered ? 1.15 : 1
                  })`,
                  zIndex: isHovered ? 50 : config.zIndex,
                }}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="block relative w-[170px] sm:w-[220px] md:w-[280px] aspect-[4/3] rounded-card overflow-hidden shadow-dark border border-border group bg-surface"
                >
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-spring group-hover:scale-110"
                    sizes="(max-width: 768px) 200px, 300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                    <p className="text-white text-xs font-mono font-medium tracking-wide">
                      {project.title}
                    </p>
                    <p className="text-white/60 text-[11px]">{project.category}</p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA Headline & Description below arc */}
        <div className="max-w-2xl space-y-5">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-medium tracking-tight text-text leading-tight">
            Let’s create something exceptional.
          </h2>
          <p className="text-text-muted text-base md:text-lg leading-relaxed">
            Your brand deserves more than an off-the-shelf template. Let’s engineer a memorable digital flagship that commands respect and converts.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="primary">
              Book a Strategy Call
            </Button>
            <Button href="/work" variant="secondary">
              Explore All Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

