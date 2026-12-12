"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  MapPin,
} from "lucide-react";
import socialWorkData from "../../content/socialWork.json";

interface InitiativeImage {
  src: string;
  caption: string;
}

interface Initiative {
  id: string;
  badge: string;
  period: string;
  title: string;
  description: string;
  highlights: string[];
  images: InitiativeImage[];
}

function InitiativeCard({
  item,
  onOpenLightbox,
}: {
  item: Initiative;
  onOpenLightbox: (images: InitiativeImage[], startIndex: number, title: string) => void;
}) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const currentImg = item.images[activeImgIdx];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIdx((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIdx((prev) => (prev + 1) % item.images.length);
  };

  return (
    <article className="rounded-card bg-[#171A21] border border-white/10 p-6 md:p-8 shadow-dark flex flex-col justify-between space-y-6 hover:border-accent/40 transition-colors duration-300">
      {/* Top Meta & Narrative */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="mono-label text-[11px] px-3 py-1 rounded-pill bg-accent/15 border border-accent/30 text-accent font-semibold">
            {item.badge}
          </span>
          <span className="mono-label text-[11px] text-text-faint flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-accent" />
            <span>{item.period}</span>
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white leading-snug">
          {item.title}
        </h3>

        <p className="text-sm md:text-base text-text-muted leading-relaxed">
          {item.description}
        </p>

        {/* Key Takeaways */}
        <ul className="space-y-1.5 pt-1">
          {item.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2.5 text-xs md:text-sm text-white/85">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Photo Showcase */}
      <div className="space-y-3 pt-2">
        {/* Main Photo Frame */}
        <div
          onClick={() => onOpenLightbox(item.images, activeImgIdx, item.title)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenLightbox(item.images, activeImgIdx, item.title);
            }
          }}
          className="relative w-full aspect-[4/3] rounded-img overflow-hidden bg-black border border-white/10 group cursor-pointer"
        >
          <Image
            src={currentImg.src}
            alt={currentImg.caption}
            fill
            unoptimized
            className="object-cover object-center transition-transform duration-500 ease-spring group-hover:scale-[1.03]"
            sizes="(max-width: 1024px) 100vw, 560px"
          />

          {/* Bottom Gradient + Caption */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />

          {/* Expand Icon */}
          <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-accent transition-all">
            <Maximize2 className="w-3.5 h-3.5" />
          </div>

          {/* Prev / Next Arrows */}
          {item.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 hover:bg-accent text-white border border-white/15 flex items-center justify-center transition-colors z-10 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 hover:bg-accent text-white border border-white/15 flex items-center justify-center transition-colors z-10 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Caption + Counter */}
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 pointer-events-none">
            <p className="text-xs text-white/90 leading-snug line-clamp-2">
              {currentImg.caption}
            </p>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-pill bg-black/75 text-white/80 border border-white/15 shrink-0">
              {activeImgIdx + 1}/{item.images.length}
            </span>
          </div>
        </div>

        {/* Clickable Thumbnail Strip */}
        <div
          className={`grid gap-2.5 ${
            item.images.length === 2 ? "grid-cols-2" : "grid-cols-4"
          }`}
        >
          {item.images.map((img, idx) => {
            const isSelected = idx === activeImgIdx;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                aria-label={`View photo ${idx + 1}: ${img.caption}`}
                className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  isSelected
                    ? "border-accent scale-[1.02] shadow-glow-sm"
                    : "border-white/10 opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.caption}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="160px"
                />
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}

export default function SocialWorksSection() {
  const [lightbox, setLightbox] = useState<{
    images: InitiativeImage[];
    index: number;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.images.length) % prev.images.length,
              }
            : null
        );
      }
      if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.images.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <section
      id="social-work"
      className="relative w-full py-20 md:py-28 px-6 md:px-12 bg-[#101216] border-y border-white/10 overflow-hidden"
    >
      {/* Subtle warm radial light */}
      <div className="absolute -bottom-24 left-1/4 w-[600px] h-[400px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-content mx-auto relative z-10 space-y-12 md:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-pill bg-accent/15 border border-accent/30 text-accent font-mono text-xs uppercase tracking-wider font-semibold">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>{socialWorkData.pill}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white leading-[1.1]">
              {socialWorkData.title}
            </h2>
          </div>

          <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-xl">
            {socialWorkData.summary}
          </p>
        </div>

        {/* Two Equal Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {(socialWorkData.initiatives as Initiative[]).map((initiative) => (
            <InitiativeCard
              key={initiative.id}
              item={initiative}
              onOpenLightbox={(images, index, title) =>
                setLightbox({ images, index, title })
              }
            />
          ))}
        </div>
      </div>

      {/* Interactive Full-Size Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[10000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl space-y-4"
          >
            <div className="flex items-center justify-between text-white">
              <div>
                <p className="font-mono text-xs text-accent uppercase tracking-wider">
                  {lightbox.title}
                </p>
                <p className="text-sm text-white/80 mt-0.5">
                  {lightbox.images[lightbox.index].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full aspect-[4/3] max-h-[75vh] rounded-card overflow-hidden bg-black border border-white/15">
              <Image
                src={lightbox.images[lightbox.index].src}
                alt={lightbox.images[lightbox.index].caption}
                fill
                unoptimized
                className="object-contain"
              />
              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.images.length) %
                                prev.images.length,
                            }
                          : null
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/75 hover:bg-accent text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.images.length,
                            }
                          : null
                      )
                    }
                    aria-label="Next photo"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/75 hover:bg-accent text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
