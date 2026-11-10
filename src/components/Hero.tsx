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
        {/* Top Info Bar: Availability, Heading & Description */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 items-start">
          <div className="md:col-span-6 lg:col-span-6 flex flex-col items-start gap-4">
            <AvailabilityBadge />
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium leading-[1.2] text-text tracking-tight max-w-xl">
              {siteConfig.hero.intro}
            </h2>
          </div>

          <div className="md:col-span-6 lg:col-span-6 flex flex-col md:items-end justify-start gap-4 text-left md:text-right">
            <p className="text-text-muted text-sm md:text-[14.5px] max-w-lg leading-relaxed">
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

        {/* Center / Signature Stage: Layered Portrait + Front Name at Bottom Area */}
        <div className="relative w-full h-[520px] sm:h-[620px] md:h-[720px] lg:h-[780px] xl:h-[840px] flex items-end justify-center my-auto overflow-visible">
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

          {/* Layer: Portrait Cut-Out (Shifted to the top a little bit more) */}
          <div
            className="relative z-10 h-full w-full max-w-[850px] sm:max-w-[980px] md:max-w-[1120px] lg:max-w-[1240px] mx-auto flex items-end justify-center pointer-events-none pb-8 sm:pb-12 md:pb-16 transition-transform duration-200 ease-out"
            style={{
              transform: `translate3d(${portraitOffsetX}px, ${portraitOffsetY - 35}px, 0)`,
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
                className="w-full h-auto max-h-[92%] sm:max-h-[95%] object-contain object-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.7)] transition-all duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1240px) 90vw, 1240px"
              />
            </div>

            {/* Bottom Gradient Overlay: Melts portrait seamlessly into the background */}
            <div
              className="absolute bottom-0 left-0 right-0 h-36 sm:h-44 pointer-events-none z-20"
              style={{
                background: "var(--hero-overlay)",
              }}
            />
          </div>

          {/* Layer: RIHAL AHMED text brought to FRONT (z-30), positioned at bottom side area of image, reduced size so it does not cut */}
          <div
            className="absolute bottom-1 sm:bottom-3 md:bottom-6 left-0 right-0 z-30 flex items-center justify-center pointer-events-none transition-transform duration-200 ease-out px-4"
            style={{
              transform: `translate3d(${nameOffsetX}px, ${nameOffsetY}px, 0)`,
            }}
          >
            <h1
              className="hero-name-typography w-full text-center tracking-tight uppercase whitespace-nowrap select-none font-medium drop-shadow-[0_12px_32px_rgba(0,0,0,0.9)]"
              style={{
                backgroundImage:
                  theme === "dark"
                    ? "linear-gradient(180deg, #FFFFFF 15%, rgba(255, 255, 255, 0.70) 100%)"
                    : "linear-gradient(180deg, #141414 15%, rgba(20, 20, 20, 0.65) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              RIHAL AHMED
            </h1>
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

