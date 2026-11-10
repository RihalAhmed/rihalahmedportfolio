"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowUp, Copy, Check, Sparkles } from "lucide-react";
import ThemeSwitch from "./ThemeSwitch";
import Button from "./Button";
import siteConfig from "../../content/siteConfig.json";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="w-full bg-bg-elevated border-t border-border mt-24 md:mt-36 pt-20 md:pt-28 pb-12 transition-colors duration-300">
      <div className="max-w-content mx-auto px-6 md:px-12">
        {/* Large Contact CTA Box */}
        <div className="relative rounded-card p-8 md:p-16 bg-surface border border-border shadow-dark overflow-hidden mb-20">
          {/* Subtle accent glow behind CTA */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-accent/15 border border-accent/30 text-accent font-mono text-xs uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next Availability: Immediate</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text leading-tight">
                Let’s create something exceptional together.
              </h2>
              <p className="text-text-muted text-base md:text-lg leading-relaxed">
                Have an ambitious brand, product, or agency project? I’m currently booking flagship builds for international clients.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
              <Button href="/contact" variant="primary">
                Start a Conversation
              </Button>
              <button
                onClick={copyEmail}
                type="button"
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-pill bg-bg border border-border text-text hover:bg-surface-hover text-sm font-medium transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-500" />
                    <span>Copied {siteConfig.contact.email}!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-accent" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer Navigation & Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-16 border-b border-border">
          {/* Col 1: Studio info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center text-white font-mono text-xs font-bold">
                R
              </div>
              <span className="text-lg font-medium text-text">{siteConfig.name}</span>
            </div>
            <p className="text-text-muted text-sm max-w-md leading-relaxed">
              {siteConfig.bio}
            </p>
            <div className="font-mono text-xs text-text-faint pt-2">
              Based in {siteConfig.contact.location} • Works worldwide (US/UK friendly)
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <p className="mono-label text-text-faint">Index</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-text-muted hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-text-muted hover:text-accent transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-text-muted hover:text-accent transition-colors">
                  About & Timeline
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-text-muted hover:text-accent transition-colors">
                  Services & Retainers
                </Link>
              </li>
              <li>
                <Link href="/journal" className="text-text-muted hover:text-accent transition-colors">
                  Journal
                </Link>
              </li>
              <li>
                <Link href="/ventures" className="text-text-muted hover:text-accent transition-colors">
                  Ventures
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-text-muted hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Socials */}
          <div className="space-y-3">
            <p className="mono-label text-text-faint">Connect</p>
            <ul className="space-y-2 text-sm">
              {siteConfig.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors group"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-text-faint group-hover:text-accent transition-transform group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors"
                >
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Theme Switch, Copyright, Back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-text-faint font-mono">
          <div className="flex items-center gap-4">
            <ThemeSwitch showLabel />
            <span>Theme choice persists</span>
          </div>

          <div>
            © {new Date().getFullYear()} Rihal Ahmed. Designed & Built strictly per DESIGN.md.
          </div>

          <button
            onClick={scrollToTop}
            type="button"
            className="flex items-center gap-2 hover:text-text transition-colors group cursor-pointer"
          >
            <span>Back to top</span>
            <div className="w-6 h-6 rounded-full bg-surface border border-border flex items-center justify-center group-hover:border-accent transition-colors">
              <ArrowUp className="w-3 h-3 text-accent group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}

