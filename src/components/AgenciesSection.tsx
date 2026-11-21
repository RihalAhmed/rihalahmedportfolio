"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Pause, Sparkles, Building2, Users, Mic, ExternalLink, ShieldAlert } from "lucide-react";
import Button from "./Button";
import agenciesData from "../../content/agencies.json";

export default function AgenciesSection() {
  const [playingVideo, setPlayingVideo] = useState(false);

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
          {agenciesData.map((agency, index) => {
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

                {/* Main Agency Content Body: 2 Columns */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Left Column: Mission, Pitch & Social Links */}
                  <div className="lg:col-span-6 space-y-6">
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

                  {/* Right Column: Visual Showcase & Media Moments */}
                  <div className="lg:col-span-6 space-y-6">
                    {/* Visual Portfolio Gallery */}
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

                    {/* Special Feature 1: The Luxury Watch Agency Instagram Video Feature */}
                    {isWatchAgency && agency.videoFeature && (
                      <div className="rounded-card bg-bg border border-border p-6 shadow-dark space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-border">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                            <span className="mono-label text-xs text-accent font-semibold">
                              Featured Founder Reel
                            </span>
                          </div>
                          <span className="text-xs font-mono text-text-faint">Instagram Reel</span>
                        </div>

                        <div className="space-y-2">
                          <h5 className="text-base font-medium text-text leading-snug">
                            {agency.videoFeature.title}
                          </h5>
                          <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                            {agency.videoFeature.description}
                          </p>
                        </div>

                        {/* Interactive Video Player / Reel Embed Container */}
                        <div className="pt-2">
                          {playingVideo ? (
                            <div className="relative w-full aspect-[9/16] sm:aspect-[16/9] rounded-img overflow-hidden bg-black border border-border">
                              <iframe
                                src="https://www.instagram.com/p/DcRKexOT64D/embed/"
                                className="w-full h-full border-0"
                                allowFullScreen
                                scrolling="no"
                              />
                              <button
                                onClick={() => setPlayingVideo(false)}
                                className="absolute top-3 right-3 z-20 px-3 py-1 rounded-pill bg-black/80 text-white font-mono text-xs border border-white/20 hover:bg-black"
                              >
                                Close Video
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between p-4 rounded-img bg-surface border border-border hover:border-accent/60 transition-colors">
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => setPlayingVideo(true)}
                                  className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center shadow-glow-sm hover:scale-105 transition-transform shrink-0"
                                  aria-label="Play Instagram Video"
                                >
                                  <Play className="w-4 h-4 fill-white ml-0.5" />
                                </button>
                                <div>
                                  <p className="text-xs font-medium text-text">
                                    Watch Rihal explain luxury watch web design
                                  </p>
                                  <p className="text-[11px] text-text-faint font-mono">
                                    Hosted on Instagram (@theluxurywatchagency)
                                  </p>
                                </div>
                              </div>

                              <a
                                href={agency.videoFeature.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                              >
                                <span>Watch on Instagram</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Special Feature 2: DevGrids Facebook Social Proof & Keynote Moments */}
                    {!isWatchAgency && agency.socialMoments && (
                      <div className="space-y-3">
                        <p className="mono-label text-xs text-text-faint">
                          Founder Keynote & Team Moments:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {agency.socialMoments.map((moment, mIdx) => (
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
                                {moment.tags.slice(0, 2).map((t, ti) => (
                                  <span key={ti}>{t}</span>
                                ))}
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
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
