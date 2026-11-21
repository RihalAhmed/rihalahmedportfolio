"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Pause, Building2, ShieldAlert } from "lucide-react";
import agenciesData from "../../content/agencies.json";

function AgencyVideoPlayer({
  src,
  poster,
}: {
  src: string;
  poster?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.muted = false;
      videoRef.current.volume = 1;
      videoRef.current.play().catch((err) => {
        console.error("Playback error:", err);
      });
    }
  };

  return (
    <div className="relative w-full max-w-[250px] sm:max-w-[260px] md:max-w-[275px] aspect-[9/16] mx-auto lg:mr-0 lg:ml-auto rounded-card overflow-hidden bg-black border border-border shadow-dark flex items-center justify-center group select-none">
      {/* 9:16 Vertical Video (No ambient blur, crisp full player) */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onClick={togglePlay}
        className="w-full h-full object-cover cursor-pointer"
      />

      {/* Single Play / Pause Button */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause video" : "Play video"}
        className={`absolute z-20 w-14 h-14 md:w-16 md:h-16 rounded-full bg-accent text-white flex items-center justify-center shadow-glow transition-all duration-300 cursor-pointer ${
          isPlaying
            ? "opacity-0 group-hover:opacity-95 scale-90 group-hover:scale-100"
            : "opacity-100 scale-100 hover:scale-105"
        }`}
      >
        {isPlaying ? (
          <Pause className="w-6 h-6 md:w-7 md:h-7 fill-white" />
        ) : (
          <Play className="w-6 h-6 md:w-7 md:h-7 fill-white ml-0.5" />
        )}
      </button>
    </div>
  );
}

export default function AgenciesSection() {
  return (
    <section id="agencies" className="w-full py-24 md:py-36 px-6 md:px-12 border-t border-border bg-bg">
      <div className="max-w-content mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-pill bg-accent/15 border border-accent/30 text-accent font-mono text-xs uppercase tracking-wider font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Founder & Leadership</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text leading-[1.1]">
              Agencies Founded & Directed
            </h2>
            <p className="text-text-muted text-base md:text-lg leading-relaxed">
              In addition to independent engineering, I have founded and scaled two specialized digital agencies — engineering purpose-built digital flagships for trade contractors and luxury horology houses.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="mono-label text-xs text-text-faint">
              2 Active Flagship Ventures
            </span>
          </div>
        </div>

        {/* Agencies Grid */}
        <div className="space-y-16 md:space-y-24">
          {agenciesData.map((agency) => {
            const isWatchAgency = agency.id === "the-luxury-watch-agency";

            return (
              <div
                key={agency.id}
                className="rounded-card bg-surface border border-border p-8 md:p-14 shadow-dark overflow-hidden transition-all duration-300 hover:border-accent/40"
              >
                {/* Agency Top Meta Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 mb-8 border-b border-border">
                  <div className="flex items-center gap-5">
                    {/* Agency Logo */}
                    <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden bg-bg border border-border shrink-0 shadow-md flex items-center justify-center p-2">
                      <Image
                        src={agency.logo}
                        alt={`${agency.name} Logo`}
                        fill
                        className="object-contain p-2"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="mono-label text-xs text-accent font-semibold">
                          {agency.founderTitle}
                        </span>
                        <span className="text-text-faint font-mono text-xs">•</span>
                        <span className="mono-label text-xs text-text-muted">
                          Est. {agency.foundedYear}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-text">
                        {agency.name}
                      </h3>
                    </div>
                  </div>

                  {/* Status Badge & Primary Action */}
                  <div className="flex flex-wrap items-center gap-3">
                    {agency.isWebsiteActive ? (
                      <a
                        href={agency.websiteUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 min-h-[46px] rounded-pill bg-accent hover:bg-accent-strong text-white font-medium text-xs font-mono uppercase tracking-wider shadow-glow-sm hover:shadow-glow transition-all"
                      >
                        <span>Visit Agency Site</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-bg border border-border text-text-muted text-xs font-mono">
                        <ShieldAlert className="w-3.5 h-3.5 text-accent" />
                        <span>Site Upgrades in Progress</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Main Agency Content Body: 2 Columns (70/30 for watch agency, 50/50 for devgrids) */}
                <div className={`grid grid-cols-1 gap-10 lg:gap-12 items-start lg:grid-cols-12`}>
                  {/* Left Column: Mission, Pitch & Social Links (~70% width for watch agency) */}
                  <div className={`${isWatchAgency ? "lg:col-span-8" : "lg:col-span-6"} space-y-6`}>
                    <div className="space-y-3">
                      <h4 className="text-lg md:text-xl font-medium text-text">
                        {agency.tagline}
                      </h4>
                      <p className="text-sm md:text-base text-text-muted leading-relaxed">
                        {agency.description}
                      </p>
                    </div>

                    {/* Highlights bullet points */}
                    <div className="space-y-2.5 pt-2">
                      <p className="mono-label text-xs text-text-faint">Core Distinctions:</p>
                      <ul className="space-y-2">
                        {agency.highlights.map((h, i) => (
                          <li key={i} className="flex items-center gap-2.5 text-sm text-text">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specialties Tags */}
                    <div className="space-y-2.5 pt-2">
                      <p className="mono-label text-xs text-text-faint">Capabilities:</p>
                      <div className="flex flex-wrap gap-2">
                        {agency.specialties.map((spec, i) => (
                          <span
                            key={i}
                            className="mono-label text-[11px] px-3 py-1 rounded-chip bg-bg border border-border text-text-muted"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Social Profiles for this Agency */}
                    <div className="pt-4 border-t border-border flex flex-wrap items-center gap-4 text-xs font-mono">
                      {agency.linkedinUrl && (
                        <a
                          href={agency.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors"
                        >
                          <span>LinkedIn Profile</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {isWatchAgency && agency.instagramUrl && (
                        <a
                          href={agency.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors"
                        >
                          <span>Instagram (@theluxurywatchagency)</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {!isWatchAgency && agency.facebookUrl && (
                        <a
                          href={agency.facebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors"
                        >
                          <span>Facebook Page (@devgridslab)</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Visual Showcase or Dedicated 9:16 Video Player (~30% width for watch agency) */}
                  <div className={`${isWatchAgency ? "lg:col-span-4 flex justify-center lg:justify-end" : "lg:col-span-6 space-y-6"}`}>
                    {isWatchAgency && (agency as any).video ? (
                      <AgencyVideoPlayer
                        src={(agency as any).video.src}
                        poster={(agency as any).video.poster}
                      />
                    ) : (
                      <>
                        {/* Visual Portfolio Gallery */}
                        {agency.portfolioImages && agency.portfolioImages.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {agency.portfolioImages.map((img, imgIdx) => (
                              <div
                                key={imgIdx}
                                className={`relative aspect-[16/10] rounded-img overflow-hidden bg-bg border border-border shadow-md group ${
                                  agency.portfolioImages.length === 1 ? "sm:col-span-2 aspect-[16/9]" : ""
                                }`}
                              >
                                <Image
                                  src={img}
                                  alt={`${agency.name} Portfolio`}
                                  fill
                                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Special Feature 2: DevGrids Facebook Social Proof & Keynote Moments */}
                        {!isWatchAgency && (agency as any).socialMoments && (
                          <div className="space-y-3">
                            <p className="mono-label text-xs text-text-faint">
                              Founder Keynote & Team Moments:
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {(agency as any).socialMoments.map((moment: any, mIdx: number) => (
                                <a
                                  key={mIdx}
                                  href={moment.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-4 rounded-img bg-bg border border-border hover:border-accent/60 transition-all group flex flex-col justify-between space-y-3"
                                >
                                  <div className="space-y-1.5">
                                    <div className="flex items-center justify-between">
                                      <span className="mono-label text-[10px] text-accent">
                                        {moment.type}
                                      </span>
                                      <ArrowUpRight className="w-3.5 h-3.5 text-text-faint group-hover:text-accent transition-colors" />
                                    </div>
                                    <h6 className="text-xs font-semibold text-text group-hover:text-accent transition-colors">
                                      {moment.title}
                                    </h6>
                                    <p className="text-xs text-text-muted italic line-clamp-2">
                                      “{moment.quote}”
                                    </p>
                                  </div>

                                  <div className="flex flex-wrap gap-1 text-[10px] font-mono text-text-faint">
                                    {moment.tags.slice(0, 2).map((t: string, ti: number) => (
                                      <span key={ti}>{t}</span>
                                    ))}
                                  </div>
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
