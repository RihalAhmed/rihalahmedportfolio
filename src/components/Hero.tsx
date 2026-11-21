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
    <section className="relative w-full min-h-screen flex flex-col justify-between pt-28 pb-0 px-6 md:px-12 overflow-hidden select-none">
      {/* Ambient background glow & radial light */}
      <div
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full blur-[120px] pointer-events-none transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle, rgba(255,106,26,0.18) 0%, rgba(255,106,26,0.03) 60%, transparent 80%)",
        }}
      />

      {/* Main Content Area: max-width 1600px */}
      <div className="relative w-full max-w-[1600px] mx-auto flex-1 flex flex-col justify-between z-10">
        {/* Top Info Bar: Max width with justify space between (z-30) */}
        <div className="relative z-30 w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-4">
          <div className="flex flex-col items-start gap-4 max-w-2xl lg:max-w-3xl">
            <AvailabilityBadge />
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-medium leading-[1.15] text-text tracking-tight">
              {siteConfig.hero.intro}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
            <Button href="#work" variant="primary">
              {siteConfig.hero.ctaText}
            </Button>
            <Button href="/contact" variant="secondary">
              {siteConfig.hero.secondaryCtaText}
            </Button>
          </div>
        </div>

        {/* Center / Signature Stage: Overlaps upwards towards the top without moving the above section, and sits FLUSH at the bottom to remove the gap */}
        <div className="relative w-full flex-1 min-h-[460px] sm:min-h-[540px] md:min-h-[620px] lg:min-h-[680px] flex items-end justify-center overflow-visible -mt-20 sm:-mt-28 md:-mt-36 lg:-mt-44 xl:-mt-48">
          {/* Targeted warm golden backlight glow matching Rihal's hair rim lighting */}
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[450px] sm:w-[600px] md:w-[750px] h-[350px] sm:h-[450px] md:h-[550px] rounded-full blur-[100px] pointer-events-none z-0"
            style={{
              background:
                theme === "dark"
                  ? "radial-gradient(circle, rgba(255,106,26,0.30) 0%, rgba(255,122,46,0.12) 50%, transparent 80%)"
                  : "radial-gradient(circle, rgba(242,92,5,0.22) 0%, rgba(242,92,5,0.06) 50%, transparent 80%)",
            }}
          />

          {/* Layer 2: Giant Name Text (BEHIND portrait, centered across the stage) */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 transition-transform duration-200 ease-out"
            style={{
              transform: `translate3d(${nameOffsetX}px, ${nameOffsetY}px, 0)`,
            }}
          >
            <h1
              className="hero-name-typography w-full text-center tracking-tight uppercase whitespace-nowrap select-none font-medium"
              style={{
                backgroundImage:
                  theme === "dark"
                    ? "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.35) 100%)"
                    : "linear-gradient(180deg, #141414 0%, rgba(20, 20, 20, 0.30) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              RIHAL AHMED
            </h1>
          </div>

          {/* Layer 3: Portrait Cut-Out (Flush with bottom to remove gap, reaching high towards top) */}
          <div
            className="relative z-20 w-full max-w-[620px] sm:max-w-[720px] md:max-w-[820px] lg:max-w-[880px] mx-auto flex items-end justify-center pointer-events-none transition-transform duration-200 ease-out"
            style={{
              transform: `translate3d(${portraitOffsetX}px, ${portraitOffsetY}px, 0)`,
            }}
          >
            {/* Real Photograph with high-contrast drop shadow, sitting flush at bottom */}
            <div className="relative w-full flex items-end justify-center">
              <Image
                src="/images/rihal-hero.png"
                alt="Rihal Ahmed — Web Designer & Developer"
                width={1024}
                height={576}
                priority
                className="w-full h-auto object-contain object-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.7)] transition-all duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1240px) 90vw, 1240px"
              />
            </div>

            {/* Bottom Gradient Overlay: Melts portrait smoothly into the bottom marquee line */}
            <div
              className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 pointer-events-none z-30"
              style={{
                background: "var(--hero-overlay)",
              }}
            />
          </div>
        </div>

        {/* Bottom Marquee Strip: Solid steel / ash architectural background */}
        <div className="relative -mx-6 md:-mx-12 w-[calc(100%+3rem)] md:w-[calc(100%+6rem)] bg-[#202328] dark:bg-[#202328] [data-theme='light']:bg-[#E2DFD7] border-y border-white/10 dark:border-white/10 [data-theme='light']:border-black/10 py-3 sm:py-3.5 shadow-md">
          <Marquee />
        </div>
      </div>
    </section>
  );
}
