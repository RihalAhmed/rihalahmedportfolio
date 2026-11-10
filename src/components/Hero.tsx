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
        {/* Top Info Bar: Availability, Heading & Action Buttons (Description moved to About per request) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 items-center">
          <div className="md:col-span-8 flex flex-col items-start gap-4">
            <AvailabilityBadge />
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-medium leading-[1.15] text-text tracking-tight max-w-2xl">
              {siteConfig.hero.intro}
            </h2>
          </div>

          <div className="md:col-span-4 flex flex-col md:items-end justify-center gap-3 text-left md:text-right">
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

        {/* Center / Signature Stage: Giant Name Behind + Lifted Portrait in Front */}
        <div className="relative w-full h-[520px] sm:h-[620px] md:h-[720px] lg:h-[780px] xl:h-[820px] flex items-center justify-center my-auto overflow-visible">
          {/* Targeted warm golden backlight glow matching Rihal's hair rim lighting */}
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[450px] sm:w-[600px] md:w-[750px] h-[350px] sm:h-[450px] md:h-[550px] rounded-full blur-[100px] pointer-events-none z-0"
            style={{
              background:
                theme === "dark"
                  ? "radial-gradient(circle, rgba(255,106,26,0.30) 0%, rgba(255,122,46,0.12) 50%, transparent 80%)"
                  : "radial-gradient(circle, rgba(242,92,5,0.22) 0%, rgba(242,92,5,0.06) 50%, transparent 80%)",
            }}
          />

          {/* Layer 2: Giant Name Text (BEHIND portrait, as originally designed) */}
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

          {/* Layer 3: Portrait Cut-Out (Reduced in size and lifted up toward the top even more) */}
          <div
            className="relative z-20 h-full w-full max-w-[620px] sm:max-w-[720px] md:max-w-[820px] lg:max-w-[900px] mx-auto flex items-end justify-center pointer-events-none pb-12 sm:pb-16 md:pb-24 transition-transform duration-200 ease-out"
            style={{
              transform: `translate3d(${portraitOffsetX}px, ${portraitOffsetY - 60}px, 0)`,
            }}
          >
            {/* Real Photograph with high-contrast drop shadow */}
            <div className="relative w-full h-full flex items-end justify-center">
              <Image
                src="/images/rihal-hero.png"
                alt="Rihal Ahmed — Web Designer & Developer"
                width={1024}
                height={576}
                priority
                className="w-full h-auto max-h-[90%] sm:max-h-[94%] object-contain object-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.7)] transition-all duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1240px) 90vw, 1240px"
              />
            </div>

            {/* Bottom Gradient Overlay: Melts portrait seamlessly into the background */}
            <div
              className="absolute bottom-0 left-0 right-0 h-36 sm:h-48 pointer-events-none z-30"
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

