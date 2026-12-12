"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Search } from "lucide-react";
import CommandPalette from "./CommandPalette";
import siteConfig from "../../content/siteConfig.json";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74v-8.37H5.07v8.37h2.78z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when full-screen menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: "About", href: "/about", number: "01" },
    { name: "Agencies", href: "/#agencies", number: "02" },
    { name: "Prosflow", href: "/#prosflow", number: "03" },
    { name: "Services", href: "/services", number: "04" },
    { name: "Journal", href: "/journal", number: "05" },
    { name: "Social Works", href: "/#social-work", number: "06" },
    { name: "Ventures", href: "/ventures", number: "07" },
    { name: "Contact", href: "/contact", number: "08" },
  ];

  return (
    <>
      <header className="fixed top-6 left-6 right-6 md:left-12 md:right-12 z-50 pointer-events-none flex items-center justify-between">
        {/* Floating Menu pill pinned top-left */}
        <div className="pointer-events-auto">
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-pill bg-surface/85 hover:bg-surface-hover backdrop-blur-[14px] border border-border shadow-dark text-text hover:text-accent transition-all duration-300 ease-spring group cursor-pointer"
          >
            <span className="mono-label text-[12px] uppercase tracking-wider font-semibold">Menu</span>
            <Menu className="w-4 h-4 text-accent transition-transform group-hover:rotate-90 duration-300" />
          </button>
        </div>

        {/* Top-right quick actions: Socials on left side of search button, then search button */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5">
          {/* Social Links directly to the left of the search button */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href="https://github.com/rihalahmed"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-surface/85 hover:bg-surface-hover backdrop-blur-[14px] border border-border text-text-muted hover:text-accent flex items-center justify-center transition-all duration-200 group"
            >
              <GithubIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:scale-110" />
            </a>
            <a
              href="https://linkedin.com/in/rihalahmed"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-surface/85 hover:bg-surface-hover backdrop-blur-[14px] border border-border text-text-muted hover:text-accent flex items-center justify-center transition-all duration-200 group"
            >
              <LinkedinIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:scale-110" />
            </a>
            <a
              href="https://www.instagram.com/theluxurywatchagency/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-surface/85 hover:bg-surface-hover backdrop-blur-[14px] border border-border text-text-muted hover:text-accent flex items-center justify-center transition-all duration-200 group"
            >
              <InstagramIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:scale-110" />
            </a>
          </div>

          {/* Search Button */}
          <button
            onClick={() => setIsCommandOpen(true)}
            aria-label="Open search command palette"
            className="flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 min-h-[34px] sm:min-h-[36px] rounded-pill bg-surface/80 hover:bg-surface-hover backdrop-blur-[14px] border border-border text-text-muted hover:text-text text-xs font-mono transition-all duration-200"
          >
            <Search className="w-3.5 h-3.5 text-accent" />
            <span>Search</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] bg-bg rounded border border-border">⌘K</kbd>
          </button>
        </div>
      </header>

      {/* Full-screen menu overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[9999] bg-bg/95 backdrop-blur-2xl flex flex-col justify-between p-6 md:p-14 animate-fadeIn overflow-y-auto">
          {/* Top header inside overlay */}
          <div className="flex items-center justify-between border-b border-border pb-6">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3"
            >
              <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center text-white font-mono text-xs font-bold">
                R
              </div>
              <span className="font-sans font-semibold text-base text-text">
                {siteConfig.name}
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2 rounded-pill bg-surface border border-border text-text hover:bg-surface-hover transition-colors font-mono text-xs uppercase"
              >
                <span>Close</span>
                <X className="w-4 h-4 text-accent" />
              </button>
            </div>
          </div>

          {/* Center Navigation Links (Oversized typography) */}
          <div className="max-w-content w-full mx-auto my-auto py-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            <nav className="flex flex-col space-y-4 md:space-y-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="group flex items-baseline gap-4 md:gap-6 text-text hover:text-accent transition-colors duration-200"
                  >
                    <span className="font-mono text-xs md:text-sm text-text-faint group-hover:text-accent font-medium">
                      {link.number}
                    </span>
                    <span
                      className={`text-4xl md:text-6xl font-medium tracking-tight group-hover:translate-x-2 transition-transform duration-300 ease-spring ${
                        isActive ? "text-accent underline underline-offset-8" : ""
                      }`}
                    >
                      {link.name}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right side studio summary & contact */}
            <div className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-border pt-8 md:pt-0 md:pl-16 space-y-8">
              <div className="space-y-4">
                <p className="mono-label text-text-faint">About the Studio</p>
                <p className="text-text-muted text-base leading-relaxed max-w-sm">
                  {siteConfig.introStatement.subtext}
                </p>
              </div>

              <div className="space-y-4">
                <p className="mono-label text-text-faint">Direct Inquiries</p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 text-xl md:text-2xl font-medium text-text hover:text-accent transition-colors"
                >
                  <span>{siteConfig.contact.email}</span>
                  <ArrowUpRight className="w-5 h-5 text-accent" />
                </a>
                <p className="text-xs text-text-faint font-mono">
                  {siteConfig.contact.timezone} • {siteConfig.contact.responseGuarantee}
                </p>
              </div>

              <div className="space-y-3">
                <p className="mono-label text-text-faint">Connect</p>
                <div className="flex flex-wrap gap-4">
                  {siteConfig.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-wider text-text-muted hover:text-accent transition-colors"
                    >
                      {social.name} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom footer inside menu */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-border text-xs text-text-faint font-mono gap-4">
            <div>© {new Date().getFullYear()} Rihal Ahmed. All rights reserved.</div>
            <div>Built strictly per DESIGN.md • Studio Grade</div>
          </div>
        </div>
      )}

      {/* Command Palette */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
      />
    </>
  );
}

