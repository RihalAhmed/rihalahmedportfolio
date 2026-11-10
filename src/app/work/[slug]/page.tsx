import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Sparkles, Layers } from "lucide-react";
import Button from "@/components/Button";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import projectsData from "../../../../content/projects.json";

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.subtitle,
      images: [{ url: project.coverImage }],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Find next project for bottom pagination
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <article className="pt-28 md:pt-36 pb-24 px-6 md:px-12">
      <div className="max-w-content mx-auto">
        {/* Back Link */}
        <div className="mb-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-text-muted hover:text-accent font-mono text-xs uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Work</span>
          </Link>
        </div>

        {/* Case Study Header */}
        <header className="space-y-6 mb-12 md:mb-16">
          <div className="flex flex-wrap items-center gap-3">
            <span className="mono-label text-accent">{project.category}</span>
            <span className="text-text-faint font-mono">•</span>
            <span className="mono-label text-text-muted">{project.client}</span>
            <span className="text-text-faint font-mono">•</span>
            <span className="mono-label text-text-faint">{project.year}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-medium tracking-tight text-text leading-[1.05]">
            {project.title}
          </h1>

          <p className="text-lg md:text-2xl text-text-muted font-normal max-w-3xl leading-relaxed">
            {project.subtitle}
          </p>

          {/* Quick links & live site */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <Button href={project.liveUrl} external variant="primary">
                Visit Live Production Site
              </Button>
            )}
            <Button href="/contact" variant="secondary">
              Inquire about similar build
            </Button>
          </div>
        </header>

        {/* Main Hero Showcase Image */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-card overflow-hidden bg-bg border border-border shadow-dark mb-16 md:mb-24">
          <Image
            src={project.heroImage || project.coverImage}
            alt={project.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1240px) 100vw, 1240px"
          />
        </div>

        {/* Results Key Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 md:mb-28">
          {project.results.map((res, i) => (
            <div
              key={i}
              className="p-6 md:p-8 rounded-card bg-surface border border-border shadow-dark flex flex-col justify-between"
            >
              <div className="text-3xl md:text-5xl font-semibold font-mono text-accent mb-2">
                {res.value}
              </div>
              <div className="mono-label text-xs text-text-muted">
                {res.label}
              </div>
            </div>
          ))}
        </div>

        {/* Brief, Challenge & Solution Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20 md:mb-28">
          {/* Left Column: Brief & Challenge */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <span className="mono-label text-accent">The Assignment</span>
              <h2 className="text-2xl md:text-3xl font-medium text-text tracking-tight">
                Project Brief
              </h2>
              <p className="text-base md:text-lg text-text-muted leading-relaxed">
                {project.brief}
              </p>
            </div>

            <div className="space-y-4">
              <span className="mono-label text-accent">The Technical Hurdle</span>
              <h3 className="text-xl md:text-2xl font-medium text-text tracking-tight">
                The Core Challenge
              </h3>
              <p className="text-base md:text-lg text-text-muted leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="space-y-4">
              <span className="mono-label text-accent">The Execution</span>
              <h3 className="text-xl md:text-2xl font-medium text-text tracking-tight">
                Architectural Solution
              </h3>
              <p className="text-base md:text-lg text-text-muted leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Right Column: Deliverables Card */}
          <div className="lg:col-span-5 rounded-card bg-surface p-8 border border-border space-y-6 shadow-dark">
            <div className="flex items-center gap-2 pb-4 border-b border-border">
              <Layers className="w-5 h-5 text-accent" />
              <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-text">
                Scope & Deliverables
              </h3>
            </div>
            <ul className="space-y-3.5">
              {project.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-text-muted">
                  <div className="w-5 h-5 rounded-full bg-bg border border-border flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent" strokeWidth={3} />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {project.testimonial && (
              <div className="mt-8 pt-6 border-t border-border space-y-3">
                <p className="italic text-text text-sm leading-relaxed">
                  “{project.testimonial.quote}”
                </p>
                <div className="font-mono text-xs text-text-faint">
                  — {project.testimonial.author}, {project.testimonial.role}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Before & After Comparison Slider */}
        <div className="mb-24 md:mb-32 p-8 md:p-12 rounded-card bg-steel-bg border border-steel-border shadow-dark space-y-6">
          <div className="space-y-2">
            <span className="mono-label text-accent">Transformation</span>
            <h2 className="text-2xl md:text-3xl font-medium text-text tracking-tight">
              Interactive Transformation (Before vs. After)
            </h2>
            <p className="text-sm text-text-muted">
              Drag the central divider to inspect the dramatic upgrade in typography, spacing rhythm, and lighting depth.
            </p>
          </div>

          <BeforeAfterSlider
            beforeImage={project.coverImage}
            afterImage={project.heroImage || project.coverImage}
            beforeLabel="Prior Legacy Setup"
            afterLabel="Custom Flagship Build"
          />
        </div>

        {/* Bottom Navigation to Next Project */}
        <div className="pt-16 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="mono-label text-text-faint">Next Case Study</span>
            <h4 className="text-xl md:text-2xl font-medium text-text mt-1">
              {nextProject.title}
            </h4>
          </div>

          <Button href={`/work/${nextProject.slug}`} variant="primary">
            View Next Project
          </Button>
        </div>
      </div>
    </article>
  );
}

