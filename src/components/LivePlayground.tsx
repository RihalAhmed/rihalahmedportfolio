"use client";

import React, { useState } from "react";
import { Sliders, RefreshCw, Sparkles, Check } from "lucide-react";

export default function LivePlayground() {
  const [accentColor, setAccentColor] = useState("#FF6A1A");
  const [fontFamily, setFontFamily] = useState<"sans" | "serif" | "mono">("sans");
  const [radius, setRadius] = useState<"pill" | "soft" | "sharp">("soft");
  const [spacing, setSpacing] = useState<"comfortable" | "compact">("comfortable");

  const colors = [
    { label: "Studio Orange (Default)", hex: "#FF6A1A" },
    { label: "Electric Cobalt", hex: "#3B82F6" },
    { label: "Cyber Emerald", hex: "#10B981" },
    { label: "Solar Gold", hex: "#F59E0B" },
    { label: "Neon Magenta", hex: "#EC4899" },
  ];

  const resetPlayground = () => {
    setAccentColor("#FF6A1A");
    setFontFamily("sans");
    setRadius("soft");
    setSpacing("comfortable");
  };

  const getRadiusClass = () => {
    if (radius === "pill") return "rounded-[32px]";
    if (radius === "sharp") return "rounded-none";
    return "rounded-card";
  };

  const getButtonRadiusClass = () => {
    if (radius === "pill") return "rounded-full";
    if (radius === "sharp") return "rounded-none";
    return "rounded-chip";
  };

  const getFontFamilyStyle = () => {
    if (fontFamily === "serif") return "Georgia, serif";
    if (fontFamily === "mono") return "var(--font-mono), monospace";
    return "var(--font-sans), sans-serif";
  };

  return (
    <section className="w-full py-24 md:py-36 px-6 md:px-12 border-t border-border bg-bg-elevated/40">
      <div className="max-w-content mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-accent/15 border border-accent/30 text-accent font-mono text-xs uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Experiment</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text">
              Design System Playground
            </h2>
            <p className="text-text-muted text-base max-w-lg">
              Test how token choices fundamentally alter the feeling of a digital brand in real time.
            </p>
          </div>

          <button
            onClick={resetPlayground}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-surface hover:bg-surface-hover border border-border text-xs font-mono uppercase text-text-muted hover:text-text transition-colors self-start md:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5 text-accent" />
            <span>Reset Tokens</span>
          </button>
        </div>

        {/* Playground Grid: Controls on left, Live Canvas Preview on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-4 rounded-card bg-surface p-6 md:p-8 border border-border space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-border">
              <Sliders className="w-4 h-4 text-accent" />
              <h3 className="text-sm font-medium uppercase font-mono tracking-wider text-text">
                Live Token Editor
              </h3>
            </div>

            {/* Accent Color Tokens */}
            <div className="space-y-3">
              <label className="mono-label text-text-faint">Accent Token (--accent)</label>
              <div className="flex items-center gap-2.5">
                {colors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setAccentColor(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform ${
                      accentColor === c.hex ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-surface" : "opacity-80 hover:opacity-100"
                    }`}
                    title={c.label}
                  >
                    {accentColor === c.hex && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Typography Token */}
            <div className="space-y-3">
              <label className="mono-label text-text-faint">Type Personality</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "sans", label: "Geometric" },
                  { id: "serif", label: "Editorial" },
                  { id: "mono", label: "Tech Mono" },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setFontFamily(t.id as any)}
                    className={`px-3 py-2 text-xs rounded-chip border transition-all text-center ${
                      fontFamily === t.id
                        ? "bg-bg text-text border-accent font-semibold"
                        : "bg-surface hover:bg-surface-hover text-text-muted border-border"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Corner Radius Token */}
            <div className="space-y-3">
              <label className="mono-label text-text-faint">Geometry & Radius</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "pill", label: "Fluid (32px)" },
                  { id: "soft", label: "Studio (24px)" },
                  { id: "sharp", label: "Sharp (0px)" },
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRadius(r.id as any)}
                    className={`px-3 py-2 text-xs rounded-chip border transition-all text-center ${
                      radius === r.id
                        ? "bg-bg text-text border-accent font-semibold"
                        : "bg-surface hover:bg-surface-hover text-text-muted border-border"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Spacing Density */}
            <div className="space-y-3">
              <label className="mono-label text-text-faint">Grid Rhythm</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "comfortable", label: "Expansive" },
                  { id: "compact", label: "Compact" },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSpacing(s.id as any)}
                    className={`px-3 py-2 text-xs rounded-chip border transition-all text-center ${
                      spacing === s.id
                        ? "bg-bg text-text border-accent font-semibold"
                        : "bg-surface hover:bg-surface-hover text-text-muted border-border"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Reactive Mockup Preview */}
          <div className="lg:col-span-8 rounded-card bg-bg border border-border p-6 md:p-10 shadow-dark overflow-hidden">
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-border text-xs text-text-faint font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="ml-2">flagship-preview.studio</span>
              </div>
              <span style={{ color: accentColor }}>LIVE TOKENS APPLIED</span>
            </div>

            {/* Mock Site Container */}
            <div
              className={`transition-all duration-300 ${
                spacing === "comfortable" ? "space-y-8" : "space-y-4"
              }`}
              style={{ fontFamily: getFontFamilyStyle() }}
            >
              {/* Mock Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-sm tracking-tight text-text">
                  <div
                    className="w-5 h-5 flex items-center justify-center text-white text-[10px]"
                    style={{
                      backgroundColor: accentColor,
                      borderRadius: radius === "sharp" ? "0px" : "999px",
                    }}
                  >
                    R
                  </div>
                  <span>ARCHETYPE STUDIO</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-text-muted">
                  <span>Work</span>
                  <span>About</span>
                  <span>Contact</span>
                </div>
              </div>

              {/* Mock Hero Card */}
              <div
                className={`p-6 md:p-8 bg-surface border border-border transition-all duration-300 ${getRadiusClass()}`}
              >
                <div className="max-w-md space-y-4">
                  <span
                    className="text-xs font-mono font-semibold tracking-wider uppercase px-2.5 py-1 inline-block"
                    style={{
                      color: accentColor,
                      backgroundColor: `${accentColor}18`,
                      borderRadius: radius === "sharp" ? "0px" : "999px",
                    }}
                  >
                    BESPOKE DIGITAL CRAFT
                  </span>
                  <h4 className="text-2xl md:text-3xl font-medium tracking-tight text-text">
                    Engineering iconic digital flagships that convert.
                  </h4>
                  <p className="text-text-muted text-sm leading-relaxed">
                    A demonstration of how typography clamps, geometric radiuses, and intentional accent hues harmonize into an unforgettable presence.
                  </p>
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      className={`px-5 py-2.5 text-xs font-semibold text-white transition-transform active:scale-95 ${getButtonRadiusClass()}`}
                      style={{
                        backgroundColor: accentColor,
                        boxShadow: `0 0 20px ${accentColor}40`,
                      }}
                    >
                      Explore Case Study
                    </button>
                    <button
                      className={`px-5 py-2.5 text-xs font-medium text-text bg-bg border border-border hover:bg-surface-hover ${getButtonRadiusClass()}`}
                    >
                      Documentation
                    </button>
                  </div>
                </div>
              </div>

              {/* Mock Grid of 2 mini cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  className={`p-5 bg-surface border border-border ${getRadiusClass()}`}
                >
                  <div
                    className="text-2xl font-bold font-mono mb-1"
                    style={{ color: accentColor }}
                  >
                    +210%
                  </div>
                  <div className="text-xs text-text-muted">Conversion Jump</div>
                </div>
                <div
                  className={`p-5 bg-surface border border-border ${getRadiusClass()}`}
                >
                  <div
                    className="text-2xl font-bold font-mono mb-1"
                    style={{ color: accentColor }}
                  >
                    100/100
                  </div>
                  <div className="text-xs text-text-muted">Lighthouse Speed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

