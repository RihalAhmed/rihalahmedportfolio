"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import testimonialsData from "../../content/testimonials.json";

export default function TestimonialsSection() {
  return (
    <section className="w-full py-24 md:py-36 px-6 md:px-12 border-t border-border">
      <div className="max-w-content mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="space-y-3">
            <span className="mono-label text-accent">Social Proof</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text">
              Trusted by Founders & Studios
            </h2>
          </div>
          <p className="text-text-muted text-sm md:text-base max-w-sm">
            Direct feedback from client partners across Switzerland, United Kingdom, and the United States.
          </p>
        </div>

        {/* 3-up Grid of small cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="rounded-card bg-surface hover:bg-surface-hover p-6 md:p-8 border border-border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-dark"
            >
              {/* 5 Orange Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(item.rating || 5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                    strokeWidth={0}
                  />
                ))}
              </div>

              {/* Short Quote (max 2 lines per DESIGN.md) */}
              <p className="text-text text-base font-normal leading-snug mb-6 line-clamp-3">
                “{item.quote}”
              </p>

              {/* Author & Avatar */}
              <div className="flex items-center gap-3.5 pt-4 border-t border-border/60">
                <div className="relative w-11 h-11 rounded-full overflow-hidden bg-bg border border-border shrink-0">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-text">{item.name}</h4>
                  <p className="text-xs text-text-muted">
                    {item.role}, <span className="text-text-faint">{item.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

