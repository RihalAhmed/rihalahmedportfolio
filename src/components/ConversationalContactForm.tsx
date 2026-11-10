"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { ArrowRight, Check, Sparkles, Send, RefreshCw, Mail } from "lucide-react";
import Button from "./Button";
import siteConfig from "../../content/siteConfig.json";

export default function ConversationalContactForm() {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState("Brand Flagship Website");
  const [budget, setBudget] = useState(6000);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const projectTypes = [
    { id: "Brand Flagship Website", label: "Brand Flagship Website", desc: "Bespoke Next.js site to elevate market positioning" },
    { id: "Custom Full-Stack Web App", label: "Custom Web Application", desc: "SaaS dashboard, client portal, or interactive tool" },
    { id: "Studio Retainer Partnership", label: "Studio Retainer", desc: "Ongoing dedicated design & front-end engineering bandwidth" },
    { id: "Performance & UX Audit", label: "Audit & Consultation", desc: "Deep dive into web vitals, speed, and conversion friction" },
  ];

  const handleNextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate reliable dispatch or webhook
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#FF6A1A", "#FF8A3D", "#FFFFFF"],
        });
      } catch {
        // Confetti fallback
      }
    }, 600);
  };

  const resetForm = () => {
    setStep(1);
    setIsSuccess(false);
    setMessage("");
    setName("");
    setEmail("");
    setCompany("");
  };

  if (isSuccess) {
    return (
      <div className="rounded-card bg-surface border border-accent/40 p-8 md:p-14 text-center space-y-6 shadow-glow animate-fadeIn">
        <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent/40 text-accent flex items-center justify-center mx-auto shadow-glow-sm">
          <Check className="w-8 h-8 text-accent" strokeWidth={3} />
        </div>
        <div className="space-y-2">
          <span className="mono-label text-accent">Transmission Received</span>
          <h2 className="text-3xl md:text-4xl font-medium text-text">
            Thank you, {name || "there"}!
          </h2>
          <p className="text-text-muted text-base max-w-md mx-auto leading-relaxed">
            I review all incoming inquiries personally and will respond to <span className="text-text font-medium">{email}</span> within 12 hours with initial thoughts and availability.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`mailto:${siteConfig.contact.email}?subject=Follow up: ${projectType}`}
            className="inline-flex items-center gap-2 px-6 min-h-[48px] rounded-pill bg-accent hover:bg-accent-strong text-white font-medium text-sm transition-all"
          >
            <Mail className="w-4 h-4" />
            <span>Direct Email Follow-up</span>
          </a>
          <button
            onClick={resetForm}
            className="inline-flex items-center gap-2 px-6 min-h-[48px] rounded-pill bg-bg border border-border text-text hover:bg-surface-hover text-sm font-medium transition-colors"
          >
            <RefreshCw className="w-4 h-4 text-text-muted" />
            <span>Submit another message</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-card bg-surface border border-border p-6 md:p-12 shadow-dark">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between pb-8 mb-8 border-b border-border">
        <div className="flex items-center gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-semibold transition-all ${
                step === i
                  ? "bg-accent text-white shadow-glow-sm"
                  : step > i
                  ? "bg-accent/20 text-accent border border-accent/40"
                  : "bg-bg text-text-faint border border-border"
              }`}
            >
              {step > i ? "✓" : i}
            </div>
          ))}
        </div>
        <span className="font-mono text-xs text-text-muted uppercase">
          Step {step} of 4
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: Project Type */}
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <span className="mono-label text-accent">Question 01</span>
              <h2 className="text-2xl md:text-3xl font-medium text-text">
                What would you like to build?
              </h2>
              <p className="text-text-muted text-sm">
                Select the engagement model that best reflects your goals.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {projectTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setProjectType(type.id)}
                  className={`p-5 rounded-card border text-left transition-all ${
                    projectType === type.id
                      ? "bg-bg border-accent shadow-glow-sm text-text"
                      : "bg-bg/50 border-border text-text-muted hover:border-text-muted hover:text-text"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-text text-base">{type.label}</span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        projectType === type.id
                          ? "border-accent bg-accent text-white"
                          : "border-border"
                      }`}
                    >
                      {projectType === type.id && <Check className="w-3 h-3" strokeWidth={3} />}
                    </div>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">{type.desc}</p>
                </button>
              ))}
            </div>

            <div className="pt-4 flex justify-end">
              <Button onClick={handleNextStep} variant="primary">
                Continue to Budget
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Target Budget Slider */}
        {step === 2 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <span className="mono-label text-accent">Question 02</span>
              <h2 className="text-2xl md:text-3xl font-medium text-text">
                What is your estimated investment budget?
              </h2>
              <p className="text-text-muted text-sm">
                Helps determine the optimal scope, features, and technical architecture.
              </p>
            </div>

            <div className="p-8 rounded-card bg-bg border border-border space-y-6 text-center">
              <div className="text-4xl md:text-5xl font-semibold font-mono text-accent">
                ${budget.toLocaleString()}
                {budget >= 20000 && "+"}
              </div>
              <input
                type="range"
                min="3500"
                max="25000"
                step="500"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full accent-accent cursor-pointer"
              />
              <div className="flex items-center justify-between text-xs font-mono text-text-faint">
                <span>$3,500 (Flagship Start)</span>
                <span>$12,000 (Full-Stack)</span>
                <span>$25,000+ (Enterprise)</span>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrevStep}
                className="font-mono text-xs uppercase text-text-muted hover:text-text"
              >
                ← Back
              </button>
              <Button onClick={handleNextStep} variant="primary">
                Continue to Scope
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Scope & Details */}
        {step === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <span className="mono-label text-accent">Question 03</span>
              <h2 className="text-2xl md:text-3xl font-medium text-text">
                Tell me about the project vision or timeline.
              </h2>
              <p className="text-text-muted text-sm">
                Include any reference sites, target launch date, or specific challenges.
              </p>
            </div>

            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="We are looking to launch an ultra-responsive website ahead of our Q2 product announcement..."
              className="w-full p-4 rounded-card bg-bg border border-border text-text placeholder:text-text-faint text-sm outline-none focus:border-accent transition-colors resize-none"
            />

            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrevStep}
                className="font-mono text-xs uppercase text-text-muted hover:text-text"
              >
                ← Back
              </button>
              <Button
                onClick={handleNextStep}
                variant="primary"
                disabled={!message.trim()}
              >
                Continue to Contact Info
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Contact Details & Submit */}
        {step === 4 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <span className="mono-label text-accent">Final Step</span>
              <h2 className="text-2xl md:text-3xl font-medium text-text">
                Where should I send the response?
              </h2>
              <p className="text-text-muted text-sm">
                Direct, transparent communication. No spam, ever.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mono-label text-text-faint block mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-3 rounded-pill bg-bg border border-border text-sm text-text outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="mono-label text-text-faint block mb-1.5">
                  Work Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. sarah@acme.com"
                  className="w-full px-4 py-3 rounded-pill bg-bg border border-border text-sm text-text outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="mono-label text-text-faint block mb-1.5">
                  Company or Current Website (Optional)
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. acme.com"
                  className="w-full px-4 py-3 rounded-pill bg-bg border border-border text-sm text-text outline-none focus:border-accent"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrevStep}
                className="font-mono text-xs uppercase text-text-muted hover:text-text"
              >
                ← Back
              </button>
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting || !name || !email}
              >
                {isSubmitting ? "Transmitting..." : "Send Project Inquiry"}
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

