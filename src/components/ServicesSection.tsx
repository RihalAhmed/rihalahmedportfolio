"use client";

import React from "react";
import { Check, Sparkles } from "lucide-react";
import Button from "./Button";
import servicesData from "../../content/services.json";

export default function ServicesSection() {
  return (
    <section className="w-full py-24 md:py-36 px-6 md:px-12 border-t border-border">
      <div className="max-w-content mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 md:mb-20">
          <span className="mono-label text-accent">Engagement Models</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text">
            Transparent Services & Rates
          </h2>
          <p className="text-text-muted text-base md:text-lg">
            High standards, clear timelines, and zero surprises. Choose a project engagement or an ongoing studio retainer.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {servicesData.map((service) => {
            const isFeatured = service.featured;

            if (isFeatured) {
              // Featured Card: Uses --featured-bg, white text, inverted button
              return (
                <div
                  key={service.id}
                  className="relative rounded-card p-8 md:p-10 flex flex-col justify-between shadow-glow border border-accent/40 text-white transition-all duration-300 hover:-translate-y-1.5"
                  style={{
                    background: "var(--featured-bg)",
                  }}
                >
                  {/* Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-white/20 backdrop-blur-md text-white font-mono text-xs uppercase tracking-wider font-semibold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{service.featuredBadge || "Most Popular"}</span>
                    </span>
                    <span className="font-mono text-xs text-white/80 uppercase">
                      {service.timeline}
                    </span>
                  </div>

                  {/* Title & Price */}
                  <div className="space-y-4 mb-8">
                    <h3 className="text-2xl md:text-3xl font-medium text-white tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-white/85 text-sm leading-relaxed">
                      {service.description}
                    </p>
                    <div className="text-3xl md:text-4xl font-semibold text-white pt-2 font-mono">
                      {service.price}
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mb-10 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-white/70">
                      Everything Included:
                    </p>
                    <ul className="space-y-2.5">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-white/95">
                          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-white" strokeWidth={3} />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Inverted Button for Featured card per DESIGN.md */}
                  <Button href="/contact" variant="inverted" className="w-full justify-center">
                    {service.cta}
                  </Button>
                </div>
              );
            }

            // Standard Card: --surface background, 24px radius, 24px padding
            return (
              <div
                key={service.id}
                className="rounded-card bg-surface hover:bg-surface-hover p-8 md:p-10 border border-border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-dark"
              >
                <div>
                  {/* Timeline Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="mono-label text-accent">{service.timeline}</span>
                  </div>

                  {/* Title & Price */}
                  <div className="space-y-4 mb-8">
                    <h3 className="text-2xl md:text-3xl font-medium text-text tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-text-muted text-sm leading-relaxed">
                      {service.description}
                    </p>
                    <div className="text-3xl md:text-4xl font-semibold text-text pt-2 font-mono">
                      {service.price}
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mb-10">
                    <p className="mono-label text-text-faint">What you get:</p>
                    <ul className="space-y-2.5">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-text-muted">
                          <div className="w-5 h-5 rounded-full bg-bg border border-border flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-accent" strokeWidth={3} />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Button href="/contact" variant="secondary" className="w-full justify-center">
                  {service.cta}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

