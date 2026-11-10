import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import Button from "@/components/Button";
import venturesData from "../../../content/ventures.json";

export const metadata: Metadata = {
  title: "Ventures — Future Horizons",
  description: "A calm, honest roadmap of long-term ventures in software, services, and physical craft by Rihal Ahmed.",
};

export default function VenturesPage() {
  return (
    <div className="pt-28 md:pt-36 pb-24 px-6 md:px-12">
      <div className="max-w-content mx-auto">
        {/* Header */}
        <header className="space-y-4 mb-16 max-w-2xl">
          <span className="mono-label text-accent">Long-term Vision</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-text">
            {venturesData.title}
          </h1>
          <p className="text-text-muted text-base md:text-lg leading-relaxed">
            {venturesData.statement}
          </p>
        </header>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {venturesData.ventures.map((v, i) => (
            <div
              key={i}
              className="p-8 rounded-card bg-surface border border-border shadow-dark flex flex-col justify-between space-y-8 hover:border-accent/40 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <span className="font-mono text-2xl font-bold text-accent">
                    {v.pillar}
                  </span>
                  <span className="mono-label text-[10px] text-text-faint px-2.5 py-1 rounded-pill bg-bg border border-border">
                    {v.status}
                  </span>
                </div>
                <h3 className="text-2xl font-medium text-text">{v.type}</h3>
                <p className="text-sm md:text-base text-text-muted leading-relaxed">
                  {v.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border/50">
                <Link
                  href="/journal"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-accent hover:underline"
                >
                  <span>Follow notes in Journal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Follow along CTA box */}
        <div className="rounded-card bg-surface border border-border p-8 md:p-14 text-center max-w-2xl mx-auto space-y-4 shadow-dark">
          <Compass className="w-8 h-8 text-accent mx-auto" />
          <h2 className="text-2xl md:text-3xl font-medium text-text">
            Follow the Journey
          </h2>
          <p className="text-sm md:text-base text-text-muted leading-relaxed">
            I document experiments, lessons, and milestones transparently in the studio journal.
          </p>
          <div className="pt-2 flex justify-center">
            <Button href="/journal" variant="primary">
              Read Studio Journal
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

