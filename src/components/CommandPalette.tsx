"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Sun, Moon, Copy, Check, FileText, Briefcase, BookOpen, Layers, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import projectsData from "../../content/projects.json";
import journalData from "../../content/journal.json";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open
          // will be handled by parent or toggle
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const copyEmail = () => {
    navigator.clipboard.writeText("rihalahmed10@gmail.com");
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 1200);
  };

  const pages = [
    { name: "Home", href: "/", icon: Layers },
    { name: "Selected Work", href: "/work", icon: Briefcase },
    { name: "About & Story", href: "/about", icon: FileText },
    { name: "Services & Retainers", href: "/services", icon: Layers },
    { name: "Journal & Articles", href: "/journal", icon: BookOpen },
    { name: "Contact & Booking", href: "/contact", icon: ArrowRight },
    { name: "Ventures", href: "/ventures", icon: Layers },
  ];

  const filteredPages = pages.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const filteredProjects = projectsData.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPosts = journalData.filter(
    (post) =>
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const navigateTo = (url: string) => {
    onClose();
    router.push(url);
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-surface border border-border rounded-card shadow-dark overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-border bg-bg-elevated/40">
          <Search className="w-5 h-5 text-text-muted" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command, project, or topic... (Esc to close)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-text placeholder:text-text-faint text-[16px] font-sans"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-surface-hover text-text-muted transition-colors"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {/* Quick Actions */}
          {!query && (
            <div>
              <p className="mono-label text-text-faint px-3 mb-2">Quick Actions</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-chip hover:bg-surface-hover text-text text-sm transition-colors text-left"
                >
                  {theme === "dark" ? (
                    <Sun className="w-4 h-4 text-accent" />
                  ) : (
                    <Moon className="w-4 h-4 text-accent" />
                  )}
                  <span>Toggle {theme === "dark" ? "Light" : "Dark"} Mode</span>
                </button>
                <button
                  onClick={copyEmail}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-chip hover:bg-surface-hover text-text text-sm transition-colors text-left"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-accent" />
                  )}
                  <span>{copied ? "Email Copied!" : "Copy Email Address"}</span>
                </button>
              </div>
            </div>
          )}

          {/* Navigation Pages */}
          {filteredPages.length > 0 && (
            <div>
              <p className="mono-label text-text-faint px-3 mb-2">Pages</p>
              <div className="space-y-1">
                {filteredPages.map((page) => {
                  const Icon = page.icon;
                  return (
                    <button
                      key={page.href}
                      onClick={() => navigateTo(page.href)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-chip hover:bg-surface-hover text-text text-sm transition-colors group text-left"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" />
                        <span className="font-medium">{page.name}</span>
                      </div>
                      <span className="text-xs text-text-faint group-hover:text-text-muted font-mono">
                        {page.href}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <p className="mono-label text-text-faint px-3 mb-2">Projects</p>
              <div className="space-y-1">
                {filteredProjects.map((p) => (
                  <button
                    key={p.slug}
                    onClick={() => navigateTo(`/work/${p.slug}`)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-chip hover:bg-surface-hover text-text text-sm transition-colors group text-left"
                  >
                    <div>
                      <div className="font-medium text-text group-hover:text-accent transition-colors">
                        {p.title}
                      </div>
                      <div className="text-xs text-text-muted line-clamp-1">
                        {p.subtitle}
                      </div>
                    </div>
                    <span className="mono-label text-[10px] bg-bg px-2 py-0.5 rounded-full border border-border">
                      {p.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Journal Posts */}
          {filteredPosts.length > 0 && (
            <div>
              <p className="mono-label text-text-faint px-3 mb-2">Journal</p>
              <div className="space-y-1">
                {filteredPosts.map((post) => (
                  <button
                    key={post.slug}
                    onClick={() => navigateTo(`/journal/${post.slug}`)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-chip hover:bg-surface-hover text-text text-sm transition-colors group text-left"
                  >
                    <div>
                      <div className="font-medium text-text group-hover:text-accent transition-colors">
                        {post.title}
                      </div>
                      <div className="text-xs text-text-muted">
                        {post.readTime} • {post.tags.join(", ")}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-text-faint group-hover:text-accent transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-6 py-3 border-t border-border bg-bg-elevated/20 flex items-center justify-between text-xs text-text-faint font-mono">
          <div className="flex items-center gap-3">
            <span>Navigation: [Click / Return]</span>
            <span>Close: [Esc]</span>
          </div>
          <div className="text-accent">Rihal Ahmed • Studio</div>
        </div>
      </div>
    </div>
  );
}

