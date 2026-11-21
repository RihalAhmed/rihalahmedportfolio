"use client";

import React from "react";
import Button from "./Button";
import siteConfig from "../../content/siteConfig.json";

export default function IntroStatement() {
  const { headline, subtext, stats } = siteConfig.introStatement;

  return (
    <section className="w-full py-24 md:py-36 px-6 md:px-12 border-t border-border">
      <div className="max-w-content mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Big Headline */}
          <div className="lg:col-span-7 space-y-6">
            <span className="mono-label text-accent">Core Philosophy</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text leading-[1.15]">
              {headline}
            </h2>
            <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-xl">
              {subtext}
            </p>
            <div className="pt-4">
              <Button
                href="/about"
                variant="primary"
                className="w-full justify-center min-h-[56px] text-base font-semibold shadow-glow-sm hover:shadow-glow"
              >
                Read Full Background &amp; Timeline
              </Button>
            </div>
          </div>

          {/* Right Column: 4 Stat Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-6 md:p-8 rounded-card bg-surface border border-border flex flex-col justify-between hover:border-accent/40 transition-colors duration-300"
              >
                <div className="text-4xl md:text-5xl font-medium text-accent tracking-tight mb-3">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-text-muted font-sans leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

