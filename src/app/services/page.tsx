import type { Metadata } from "next";
import ServicesSection from "@/components/ServicesSection";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Services & Studio Retainers — Rihal Ahmed",
  description: "Transparent pricing and engagement models for custom brand websites, full-stack web applications, and ongoing design engineering retainers.",
};

export default function ServicesPage() {
  const faqs = [
    {
      q: "How fast can you ship my project?",
      a: "A bespoke brand flagship site typically launches within 2 to 3 weeks from kickoff. Full-stack interactive applications take 3 to 5 weeks. For ongoing retainers, requests have a guaranteed 24 to 48 hour turnaround.",
    },
    {
      q: "Why do you not use standard templates or Webflow templates?",
      a: "Templates produce bloated code, sluggish mobile scores, and look identical to competitors. Custom Next.js code gives your brand absolute creative freedom, silky 60fps micro-interactions, and 100/100 Lighthouse performance that converts.",
    },
    {
      q: "How does the payment and contract schedule work?",
      a: "For project-based builds, engagements are split 50% upfront to reserve the slot and 50% upon final launch approval. Retainers are billed monthly in advance and can be paused or cancelled at any time with zero long-term lock-in.",
    },
    {
      q: "How do we communicate throughout the build?",
      a: "We set up a private Slack or WhatsApp channel with direct access to me. You receive live URLs with progress every 48 hours instead of waiting weeks for static presentations.",
    },
    {
      q: "Do you offer post-launch support and hosting guidance?",
      a: "Yes. Every build includes 30 to 60 days of dedicated post-launch warranty, bug fixes, and full video walkthrough training on managing your content.",
    },
  ];

  return (
    <div className="pt-28 md:pt-36 pb-24">
      {/* 3 Main Services (Middle Card Featured Orange) */}
      <ServicesSection />

      {/* FAQ Section */}
      <section className="w-full py-24 md:py-32 px-6 md:px-12 border-t border-border">
        <div className="max-w-content mx-auto">
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-16">
            <span className="mono-label text-accent">Clarity & Terms</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text">
              Frequently Asked Questions
            </h2>
            <p className="text-text-muted text-base">
              Everything you need to know about working with Rihal Ahmed.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="p-6 md:p-8 rounded-card bg-surface border border-border space-y-3"
              >
                <h3 className="text-lg md:text-xl font-medium text-text">
                  {faq.q}
                </h3>
                <p className="text-text-muted text-sm md:text-base leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Box */}
          <div className="mt-16 text-center">
            <p className="text-text-muted text-base mb-6">
              Have a custom requirement or question not listed here?
            </p>
            <Button href="/contact" variant="primary">
              Schedule a Discovery Call
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

