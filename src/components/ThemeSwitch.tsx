"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeSwitchProps {
  className?: string;
  showLabel?: boolean;
}

export default function ThemeSwitch({ className = "", showLabel = false }: ThemeSwitchProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className={`inline-flex items-center gap-2 p-1.5 px-3 rounded-pill bg-surface border border-border hover:bg-surface-hover text-text transition-all duration-300 ease-spring active:scale-95 ${className}`}
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        {theme === "dark" ? (
          <Moon className="w-4 h-4 text-accent transition-transform duration-300 rotate-0 scale-100" />
        ) : (
          <Sun className="w-4 h-4 text-accent transition-transform duration-300 rotate-0 scale-100" />
        )}
      </div>
      {showLabel && (
        <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
          {theme === "dark" ? "Dark" : "Light"}
        </span>
      )}
    </button>
  );
}

