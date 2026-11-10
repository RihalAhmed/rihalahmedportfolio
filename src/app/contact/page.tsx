import type { Metadata } from "next";
import { Mail, Clock, MapPin, ArrowUpRight, MessageSquare } from "lucide-react";
import ConversationalContactForm from "@/components/ConversationalContactForm";
import siteConfig from "../../../content/siteConfig.json";

export const metadata: Metadata = {
  title: "Contact & Project Inquiries — Rihal Ahmed",
  description: "Start a conversation about your brand website, web application, or studio retainer with Rihal Ahmed.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 md:pt-36 pb-24 px-6 md:px-12">
      <div className="max-w-content mx-auto">
        {/* Header */}
        <header className="space-y-4 mb-16 max-w-2xl">
          <span className="mono-label text-accent">Initiate Collaboration</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-text">
            Let’s Build Something Memorable.
          </h1>
          <p className="text-text-muted text-base md:text-lg leading-relaxed">
            Have a project in mind, an inquiry about availability, or want to partner on a bespoke build? Tell me about your timeline and vision below.
          </p>
        </header>

        {/* 2-Column Layout: Form on Left, Direct Contact on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <ConversationalContactForm />
          </div>

          {/* Right Column: Direct Studio Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-card bg-surface border border-border shadow-dark space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-border">
                <MessageSquare className="w-5 h-5 text-accent" />
                <h2 className="font-mono text-sm uppercase tracking-wider text-text font-semibold">
                  Direct Line
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="mono-label text-text-faint block mb-1">
                    Primary Studio Email
                  </span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-center gap-2 text-xl font-medium text-text hover:text-accent transition-colors"
                  >
                    <span>{siteConfig.contact.email}</span>
                    <ArrowUpRight className="w-4 h-4 text-accent" />
                  </a>
                </div>

                <div>
                  <span className="mono-label text-text-faint block mb-1">
                    Agency Inquiries
                  </span>
                  <a
                    href={`mailto:${siteConfig.contact.agencyEmail}`}
                    className="text-base text-text-muted hover:text-accent transition-colors"
                  >
                    {siteConfig.contact.agencyEmail}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-border space-y-4 text-sm text-text-muted">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-accent shrink-0" />
                  <span>{siteConfig.contact.responseGuarantee}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-accent shrink-0" />
                  <span>{siteConfig.contact.timezone}</span>
                </div>
              </div>
            </div>

            {/* Social channels */}
            <div className="p-8 rounded-card bg-surface border border-border shadow-dark space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-text-faint">
                Social Profiles & Activity
              </h3>
              <div className="space-y-2.5">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-chip hover:bg-surface-hover text-sm text-text transition-colors group"
                  >
                    <span>{social.name}</span>
                    <div className="flex items-center gap-1.5 text-xs text-text-faint group-hover:text-accent font-mono">
                      <span>{social.handle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

