"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import AvailabilityBadge from "./AvailabilityBadge";
import Button from "./Button";
import Marquee from "./Marquee";
import { useTheme } from "./ThemeProvider";
import siteConfig from "../../content/siteConfig.json";

export default function Hero() {
  const { theme } = useTheme();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Only desktop mouse parallax
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Normalized between -1 and 1
      const x = (e.clientX / innerWidth) * 2 - 1;
      const y = (e.clientY / innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Parallax offsets (6 to 10px in opposite directions as specified)
  const nameOffsetX = mousePos.x * -9;
  const nameOffsetY = mousePos.y * -6;
  const portraitOffsetX = mousePos.x * 9;
  const portraitOffsetY = mousePos.y * 6;

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between pt-28 pb-8 px-6 md:px-12 overflow-hidden select-none">
      {/* Ambient background glow & radial light */}
      <div
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full blur-[120px] pointer-events-none transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle, rgba(255,106,26,0.18) 0%, rgba(255,106,26,0.03) 60%, transparent 80%)",
        }}
      />

      {/* Main Content Area */}
      <div className="relative w-full max-w-content mx-auto flex-1 flex flex-col justify-between z-10">
        {/* Top Info Bar: Availability & 3-line intro */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4">
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <AvailabilityBadge />
            <h2 className="text-xl sm:text-2xl md:text-[28px] font-normal leading-[1.25] text-text tracking-tight max-w-md">
              {siteConfig.hero.intro}
            </h2>
          </div>

          <div className="md:col-span-7 flex flex-col md:items-end justify-start gap-4 text-left md:text-right">
            <p className="text-text-muted text-sm sm:text-base max-w-md leading-relaxed">
              {siteConfig.hero.pitch}
            </p>
            <div className="flex items-center gap-3">
              <Button href="#work" variant="primary">
                {siteConfig.hero.ctaText}
              </Button>
              <Button href="/contact" variant="secondary">
                {siteConfig.hero.secondaryCtaText}
              </Button>
            </div>
          </div>
        </div>

        {/* Center / Signature Stage: Giant Name + Layered Portrait */}
        <div className="relative w-full h-[480px] sm:h-[560px] md:h-[660px] flex items-center justify-center my-auto">
          {/* Layer 2: Giant Name Text (behind portrait) */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 transition-transform duration-200 ease-out"
            style={{
              transform: `translate3d(${nameOffsetX}px, ${nameOffsetY}px, 0)`,
            }}
          >
            <h1
              className="hero-name-typography w-full text-center tracking-tighter uppercase whitespace-nowrap select-none font-medium"
              style={{
                backgroundImage:
                  theme === "dark"
                    ? "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.40) 100%)"
                    : "linear-gradient(180deg, #141414 0%, rgba(20, 20, 20, 0.35) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              RIHAL AHMED
            </h1>
          </div>

          {/* Layer 3: Portrait Cut-Out (Head & shoulders overlap the giant name for depth) */}
          <div
            className="relative z-20 h-full w-full max-w-[540px] md:max-w-[640px] mx-auto md:ml-auto md:mr-16 flex items-end justify-center pointer-events-none transition-transform duration-200 ease-out"
            style={{
              transform: `translate3d(${portraitOffsetX}px, ${portraitOffsetY}px, 0)`,
            }}
          >
            {/* Dark Theme Hero Portrait */}
            <div
              className={`relative w-full h-full flex items-end justify-center transition-opacity duration-500 ${
                theme === "dark" ? "opacity-100" : "opacity-0 absolute inset-0"
              }`}
            >
              <Image
                src="/images/hero-dark.webp"
                alt="Rihal Ahmed - Web Designer & Developer"
                width={700}
                height={840}
                priority
                className="w-auto h-[95%] sm:h-[98%] object-contain object-bottom drop-shadow-2xl"
              />
            </div>

            {/* Light Theme Hero Portrait */}
            <div
              className={`relative w-full h-full flex items-end justify-center transition-opacity duration-500 ${
                theme === "light" ? "opacity-100" : "opacity-0 absolute inset-0"
              }`}
            >
              <Image
                src="/images/hero-light.webp"
                alt="Rihal Ahmed - Web Designer & Developer"
                width={700}
                height={840}
                priority
                className="w-auto h-[95%] sm:h-[98%] object-contain object-bottom drop-shadow-xl"
              />
            </div>

            {/* Bottom Gradient Overlay: Melts portrait seamlessly into the background per DESIGN.md */}
            <div
              className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-30"
              style={{
                background: "var(--hero-overlay)",
              }}
            />
          </div>
        </div>

        {/* Bottom Marquee Strip */}
        <div className="w-full pt-4">
          <Marquee />
        </div>
      </div>
    </section>
  );
}
