"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "inverted";
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  external = false,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const isPrimary = variant === "primary";
  const isInverted = variant === "inverted";

  const baseStyles =
    "group inline-flex items-center gap-3.5 px-6 min-h-[48px] rounded-pill font-sans text-[14px] md:text-[15px] font-medium transition-all duration-300 ease-spring select-none cursor-pointer";

  let variantStyles = "";
  let iconCircleStyles = "";
  let iconStyles = "";

  if (isPrimary) {
    variantStyles =
      "bg-accent hover:bg-accent-strong text-white shadow-glow-sm hover:shadow-glow hover:-translate-y-[2px] active:translate-y-0";
    iconCircleStyles =
      "w-7 h-7 rounded-full bg-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1";
    iconStyles = "w-3.5 h-3.5 text-accent";
  } else if (isInverted) {
    variantStyles =
      "bg-white hover:bg-white/90 text-[#161616] shadow-dark hover:-translate-y-[2px] active:translate-y-0";
    iconCircleStyles =
      "w-7 h-7 rounded-full bg-[#161616] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1";
    iconStyles = "w-3.5 h-3.5 text-white";
  } else {
    // Secondary
    variantStyles =
      "bg-transparent border border-border text-text hover:bg-surface-hover hover:border-text-muted hover:-translate-y-[2px] active:translate-y-0";
    iconCircleStyles =
      "w-7 h-7 rounded-full bg-surface border border-border flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1";
    iconStyles = "w-3.5 h-3.5 text-text";
  }

  const content = (
    <>
      <span className={iconCircleStyles}>
        <ArrowUpRight className={iconStyles} strokeWidth={2.5} />
      </span>
      <span>{children}</span>
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={`${baseStyles} ${variantStyles} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles} ${className} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {content}
    </button>
  );
}

