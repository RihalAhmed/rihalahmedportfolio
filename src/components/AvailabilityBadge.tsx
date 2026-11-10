"use client";

import React from "react";
import siteConfig from "../../content/siteConfig.json";

interface AvailabilityBadgeProps {
  className?: string;
}

export default function AvailabilityBadge({ className = "" }: { className?: string }) {
  const { isAvailable, badgeText } = siteConfig.availability;

  if (!isAvailable) return null;

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-pill bg-surface/80 border border-border backdrop-blur-md select-none ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
      </span>
      <span className="font-mono text-[11px] md:text-[12px] uppercase tracking-wider text-text font-medium">
        {badgeText}
      </span>
    </div>
  );
}

