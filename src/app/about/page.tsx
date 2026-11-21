import type { Metadata } from "next";
import Image from "next/image";
import { Download, Sparkles, Code2, Terminal, Compass, Zap } from "lucide-react";
import Button from "@/components/Button";
import timelineData from "../../../content/timeline.json";
import siteConfig from "../../../content/siteConfig.json";

export const metadata: Metadata = {
  title: "About — Rihal Ahmed",
  description: "The story, career timeline from 2019 to now, skills, and studio values of Rihal Ahmed.",
};

export default function AboutPage() {
  const skills = [
    { category: "Design & Direction", items: ["Design Systems", "Art Direction", "Typography & Layout", "Kinetic Motion UI", "Figma Advanced", "High-Conversion UX"] },
    { category: "Engineering Stack", items: ["Next.js 15 (App Router)", "React 19", "TypeScript", "Tailwind CSS", "GSAP & Framer Motion", "Node.js & Python"] },
    { category: "Speed & Superpowers", items: ["Antigravity AI Agent", "Sub-second Web Vitals", "Edge Caching & Vercel", "Headless E-Commerce", "Stripe API", "Semantic HTML/WCAG AA"] },
  ];

  const values = [
    {
      icon: Zap,
      title: "The Designer Who Ships",
      description: "Static mockups don't create business results. I bridge Figma visual craft with production-level code so working software arrives in days, not quarters.",
    },
    {
      icon: Terminal,
      title: "Antigravity-Augmented Velocity",
      description: "By pairing deep design sensibility with Antigravity, I move 5x faster than conventional studio pipelines, eliminating agency friction and telephone games.",
    },
    {
      icon: Code2,
      title: "Sub-Second Rigor",
      description: "Aesthetics mean nothing if a page takes 4 seconds to load. Every asset is optimized, every font subsetted, every bundle trimmed. 100/100 Lighthouse is the default standard.",
    },
    {
      icon: Compass,
      title: "Direct Communication",
      description: "No account managers, no layers of bureaucracy. You work directly with the builder who actually writes the code and moves the pixels.",
    },
  ];

  return (
    <div className="pt-28 md:pt-36 pb-24 px-6 md:px-12">
      <div className="max-w-content mx-auto">
        {/* Top Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20 md:mb-28">
          <div className="lg:col-span-7 space-y-6">
            <span className="mono-label text-accent">Background & Philosophy</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-text leading-[1.1]">
              I design and build custom websites that make brands stand out.
            </h1>
            <p className="text-lg md:text-xl text-text font-normal leading-relaxed">
              I&apos;m Rihal Ahmed — a multidisciplinary digital professional working across design, technology, and business. From crafting high-performing websites and digital products to exploring AI-powered solutions, growth strategies, and new ventures, I turn ideas into meaningful digital experiences that create real-world impact.
            </p>
            <p className="text-base md:text-lg text-text-muted leading-relaxed">
              Self-taught since 2019 in Kushtia, Bangladesh. Former agency founder at DevGrids, remote agency builder, and independent creative technologist. I understand both the high aesthetic craft and the commercial realities of running a business.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button href="/contact" variant="primary">
                Book a Conversation
              </Button>
              <a
                href="/cv-rihal-ahmed.pdf"
                download
                className="inline-flex items-center gap-2.5 px-6 min-h-[48px] rounded-pill bg-surface hover:bg-surface-hover border border-border text-text font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <Download className="w-4 h-4 text-accent" />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>

          {/* Portrait Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] rounded-card overflow-hidden bg-surface border border-border shadow-dark">
              <Image
                src="/images/about/rihal-about.png"
                alt="Rihal Ahmed"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-img bg-bg/85 backdrop-blur-md border border-border flex items-center justify-between">
                <div>
                  <p className="font-medium text-text text-sm">Rihal Ahmed</p>
                  <p className="text-xs text-text-muted">Kushtia, Bangladesh (UTC+6)</p>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Career Timeline */}
        <section className="mb-24 md:mb-36">
          <div className="space-y-3 mb-12">
            <span className="mono-label text-accent">Journey</span>
            <h2 className="text-3xl md:text-4xl font-medium text-text tracking-tight">
              Interactive Timeline (2019 — Present)
            </h2>
            <p className="text-text-muted text-base max-w-lg">
              From writing my first line of HTML in 2019 to founding DevGrids and shipping for international clients across the US and Europe.
            </p>
          </div>

          <div className="relative border-l border-border ml-4 md:ml-8 pl-6 md:pl-10 space-y-12">
            {timelineData.map((item, index) => (
              <div key={index} className="relative group">
                {/* Node indicator */}
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-bg border-2 border-accent group-hover:bg-accent group-hover:scale-125 transition-all duration-300" />

                <div className="rounded-card bg-surface hover:bg-surface-hover p-6 md:p-8 border border-border shadow-dark transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-sm font-bold text-accent">
                      {item.year}
                    </span>
                    <span className="mono-label text-[11px] text-text-faint">
                      {item.role}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-medium text-text mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Values & Principles Grid */}
        <section className="mb-24 md:mb-36">
          <div className="space-y-3 mb-12">
            <span className="mono-label text-accent">Studio Creed</span>
            <h2 className="text-3xl md:text-4xl font-medium text-text tracking-tight">
              Principles I Build By
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={i}
                  className="p-8 rounded-card bg-surface border border-border space-y-4 hover:border-accent/40 transition-colors shadow-dark"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-medium text-text">{v.title}</h3>
                  <p className="text-sm md:text-base text-text-muted leading-relaxed">
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Skills & Arsenal Matrix */}
        <section className="mb-20">
          <div className="space-y-3 mb-12">
            <span className="mono-label text-accent">Stack</span>
            <h2 className="text-3xl md:text-4xl font-medium text-text tracking-tight">
              Technical Arsenal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skills.map((group, idx) => (
              <div
                key={idx}
                className="p-6 md:p-8 rounded-card bg-surface border border-border space-y-4 shadow-dark"
              >
                <h3 className="font-mono text-xs uppercase tracking-wider text-accent font-semibold pb-2 border-b border-border">
                  {group.category}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="text-sm text-text flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

