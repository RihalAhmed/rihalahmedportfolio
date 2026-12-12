"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Pause } from "lucide-react";
import Button from "./Button";

const galleryMoments = [
  {
    id: "macbook",
    src: "/images/gallery/rihal-macbook-work.jpg",
    title: "Deep Work & Web Engineering",
    category: "Office & Production",
  },
  {
    id: "speech",
    src: "/images/gallery/conference-speech.jpg",
    title: "Keynote on Digital Craft",
    category: "IT Conference Keynote",
  },
  {
    id: "community",
    src: "/images/gallery/freelancer-community.jpg",
    title: "Kushtia Tech Community",
    category: "Freelancer Gathering",
  },
  {
    id: "workspace",
    src: "/images/gallery/studio-workspace.jpg",
    title: "Studio Workspace",
    category: "Office Setup",
  },
  {
    id: "casual",
    src: "/images/gallery/office-casual.jpg",
    title: "Studio Routine",
    category: "Casual Moment",
  },
  {
    id: "friend",
    src: "/images/gallery/agency-friend-habibur.jpg",
    title: "Agency Collaboration",
    category: "With Mr. Habibur Rahman",
  },
];

const arcConfig = [
  { rotate: -15, y: 35, zIndex: 10 },
  { rotate: -9, y: 15, zIndex: 20 },
  { rotate: -3, y: 3, zIndex: 30 },
  { rotate: 3, y: 3, zIndex: 30 },
  { rotate: 9, y: 15, zIndex: 20 },
  { rotate: 15, y: 35, zIndex: 10 },
];

function ConferenceVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.muted = false;
      videoRef.current.volume = 1;
      videoRef.current.play().catch((err) => {
        console.error("Playback error:", err);
      });
    }
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto aspect-[16/9] rounded-card overflow-hidden bg-black border border-border shadow-dark flex items-center justify-center group select-none my-6 sm:my-8">
      {/* 16:9 Widescreen Video */}
      <video
        ref={videoRef}
        src="/videos/it-conference-seo.mp4"
        poster="/videos/it-conference-seo-poster.jpg"
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onClick={togglePlay}
        className="w-full h-full object-cover cursor-pointer"
      />

      {/* Option to click and visit original Facebook post */}
      <a
        href="https://www.facebook.com/share/v/1A28PfJ6U7/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View original post on Facebook"
        className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-black/75 hover:bg-black text-white/80 hover:text-white font-mono text-[11px] border border-white/15 backdrop-blur-md transition-all duration-200 group/link"
      >
        <span>View on Facebook</span>
        <ArrowUpRight className="w-3.5 h-3.5 text-accent transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
      </a>

      {/* Single Play / Pause Button */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause video" : "Play video"}
        className={`absolute z-20 w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent text-white flex items-center justify-center shadow-glow transition-all duration-300 cursor-pointer ${
          isPlaying
            ? "opacity-0 group-hover:opacity-95 scale-90 group-hover:scale-100"
            : "opacity-100 scale-100 hover:scale-105"
        }`}
      >
        {isPlaying ? (
          <Pause className="w-7 h-7 md:w-8 md:h-8 fill-white" />
        ) : (
          <Play className="w-7 h-7 md:w-8 md:h-8 fill-white ml-1" />
        )}
      </button>
    </div>
  );
}

export default function ArchedCarousel() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="relative w-full py-12 md:py-16 px-6 md:px-12 overflow-hidden bg-bg border-t border-border">
      {/* Subtle radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-accent/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-content mx-auto flex flex-col items-center text-center relative z-10">
        {/* Section Pill */}
        <span className="mono-label text-accent mb-4 md:mb-6">Visual Gallery</span>

        {/* Fanned Arc Carousel Container with Bigger, Crisp Picture Boxes */}
        <div className="relative w-full max-w-6xl h-[230px] sm:h-[280px] md:h-[320px] lg:h-[350px] flex items-center justify-center mb-4 sm:mb-6">
          {galleryMoments.map((item, idx) => {
            const config = arcConfig[idx] || { rotate: 0, y: 0, zIndex: 10 };
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                data-cursor="View"
                className="absolute transition-all duration-500 ease-spring will-change-transform"
                style={{
                  transform: `translateX(${(idx - 2.5) * 115}px) translateY(${
                    isHovered ? config.y - 24 : config.y
                  }px) rotate(${isHovered ? 0 : config.rotate}deg) scale(${
                    isHovered ? 1.12 : 1
                  })`,
                  zIndex: isHovered ? 50 : config.zIndex,
                  backfaceVisibility: "hidden",
                }}
              >
                <div
                  className="block relative w-[200px] sm:w-[260px] md:w-[310px] lg:w-[345px] aspect-[4/3] rounded-card overflow-hidden shadow-dark border border-border group bg-surface cursor-pointer"
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    quality={95}
                    className="object-cover object-top transition-transform duration-700 ease-spring group-hover:scale-105"
                    sizes="(max-width: 768px) 640px, 1080px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                    <p className="text-white text-sm font-medium tracking-wide">
                      {item.title}
                    </p>
                    <p className="text-accent text-xs font-mono">{item.category}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technical SEO IT Conference Video Integration */}
        <ConferenceVideoPlayer />

        {/* CTA Headline & Description below video */}
        <div className="max-w-2xl space-y-4 pt-2">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-medium tracking-tight text-text leading-tight">
            Let’s create something exceptional.
          </h2>
          <p className="text-text-muted text-base md:text-lg leading-relaxed">
            Your brand deserves more than an off-the-shelf template. Let’s engineer a memorable digital flagship that commands respect and converts.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="primary">
              Book a Strategy Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

