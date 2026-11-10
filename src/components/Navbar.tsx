"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Search } from "lucide-react";
import ThemeSwitch from "./ThemeSwitch";
import CommandPalette from "./CommandPalette";
import siteConfig from "../../content/siteConfig.json";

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
    { name: "Work", href: "/work", number: "01" },
    { name: "About", href: "/about", number: "02" },
    { name: "Services", href: "/services", number: "03" },
    { name: "Journal", href: "/journal", number: "04" },
    { name: "Ventures", href: "/ventures", number: "05" },
    { name: "Contact", href: "/contact", number: "06" },
  ];

  return (
    <>
      <header className="fixed top-6 left-6 right-6 md:left-12 md:right-12 z-50 pointer-events-none flex items-center justify-between">
        {/* Floating pill pinned top-left per DESIGN.md */}
        <div className="pointer-events-auto">
          <div className="flex items-center p-1.5 pl-3 pr-2 rounded-pill bg-surface/85 backdrop-blur-[14px] border border-border shadow-dark text-text transition-all duration-300">
            {/* Logo mark + Name -> Navigates to Homepage */}
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Go to homepage"
              className="flex items-center gap-3 py-1 pr-2 rounded-pill hover:opacity-80 transition-opacity group cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white font-mono text-xs font-bold shadow-glow-sm group-hover:scale-105 transition-transform">
                R
              </div>
              <span className="font-sans font-medium text-sm tracking-tight text-text">
                {siteConfig.name}
              </span>
            </Link>

            {/* Subtle Divider */}
            <span className="w-px h-4 bg-border mx-1" />

            {/* Menu trigger button -> Only clicking this opens the menu */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex items-center gap-1.5 py-1.5 px-2.5 rounded-pill hover:bg-surface-hover text-text-muted hover:text-text transition-all duration-200 group cursor-pointer"
            >
              <span className="mono-label text-[11px] hidden sm:inline">Menu</span>
              <Menu className="w-4 h-4 transition-transform group-hover:rotate-90 duration-300" />
            </button>
          </div>
        </div>

        {/* Top-right quick actions: Command Palette trigger & theme switch */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            onClick={() => setIsCommandOpen(true)}
            aria-label="Open search command palette"
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-pill bg-surface/80 hover:bg-surface-hover backdrop-blur-[14px] border border-border text-text-muted hover:text-text text-xs font-mono transition-all duration-200"
          >
            <Search className="w-3.5 h-3.5 text-accent" />
            <span>Search</span>
            <kbd className="px-1.5 py-0.5 text-[10px] bg-bg rounded border border-border">⌘K</kbd>
          </button>

          <ThemeSwitch />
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
              <ThemeSwitch showLabel />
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

