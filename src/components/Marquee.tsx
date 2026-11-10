"use client";

import React from "react";
import siteConfig from "../../content/siteConfig.json";

interface MarqueeProps {
  items?: string[];
  className?: string;
  speed?: "normal" | "slow" | "fast";
}

export default function Marquee({
  items = siteConfig.marquee,
  className = "",
}: MarqueeProps) {
  // Repeat items for seamless continuous looping
  const repeated = [...items, ...items, ...items];

  return (
    <div className={`w-full overflow-hidden marquee-mask py-4 select-none ${className}`}>
      <div className="animate-marquee flex items-center gap-8 md:gap-14">
        {repeated.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-8 md:gap-14 shrink-0"
          >
            <span className="font-mono text-xs md:text-sm tracking-widest uppercase font-semibold text-text-faint hover:text-accent transition-colors duration-200">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent/50" />
          </div>
        ))}
      </div>
    </div>
  );
}

