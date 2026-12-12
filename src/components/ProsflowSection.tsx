"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Globe,
  BarChart3,
  MessageSquareText,
  Presentation,
  Send,
  Play,
  Copy,
  Check,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Eye,
  Link2,
  CheckCircle2,
  Code2,
} from "lucide-react";
import prosflowData from "../../content/prosflow.json";

const stepIcons = [Globe, BarChart3, MessageSquareText, Presentation, Send];

export default function ProsflowSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [selectedProspectIdx, setSelectedProspectIdx] = useState(0);
  const [scriptTab, setScriptTab] = useState<"loom" | "talkingPoints" | "blueprint">("loom");
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedPriorityIdx, setSelectedPriorityIdx] = useState(0);

  const prospect = prosflowData.prospects[selectedProspectIdx];
  const activeStep = prosflowData.steps[activeStepIdx];

  const handleCopyScript = () => {
    navigator.clipboard.writeText(prospect.scripts.loom);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(`https://${prospect.shareSlug}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <section
      id="prosflow"
      className="relative w-full py-20 md:py-28 px-6 md:px-12 border-t border-border bg-bg overflow-hidden"
    >
      {/* Subtle ambient glow behind workspace */}
      <div className="absolute top-1/3 right-0 w-[550px] h-[550px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-content mx-auto relative z-10 space-y-14 md:space-y-16">
        {/* Top Row: Prosflow Overview + Creator / Founder Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Cols: Logo, Badge, Overview */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-pill bg-accent/15 border border-accent/30 text-accent font-mono text-xs uppercase tracking-wider font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{prosflowData.badge}</span>
            </div>

            {/* Prosflow Vector Logo */}
            <div className="pt-1">
              <img
                src={prosflowData.logo}
                alt="Prosflow Logo"
                className="h-9 sm:h-11 w-auto select-none"
              />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-text leading-[1.12]">
              {prosflowData.headline}
            </h2>

            <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-2xl">
              {prosflowData.summary}
            </p>

            {/* Key capability pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                "Website Auditing",
                "Actionable Insights",
                "Sales Scripting",
                "Shareable Sales Spaces",
                "1-Link Client Conversion",
              ].map((item) => (
                <span
                  key={item}
                  className="mono-label text-[11px] px-3 py-1.5 rounded-chip bg-surface border border-border text-text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Founder / Creator Card with Rihal's photo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-card overflow-hidden bg-surface border border-border shadow-dark group">
              <div className="relative w-full aspect-[4/4] sm:aspect-[5/4] lg:aspect-[4/4] overflow-hidden bg-bg">
                <Image
                  src={prosflowData.founder.image}
                  alt={`${prosflowData.founder.name} — ${prosflowData.founder.role} of Prosflow`}
                  fill
                  unoptimized
                  className="object-cover object-top transition-transform duration-700 ease-spring group-hover:scale-[1.03]"
                />
                {/* Bottom readability gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                {/* Top Corner Status Pill */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-black/75 backdrop-blur-md border border-white/15 text-xs font-mono text-white">
                  <Code2 className="w-3.5 h-3.5 text-accent" />
                  <span>Building in Public</span>
                </div>

                {/* Bottom Founder Lockup */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-img bg-black/70 backdrop-blur-md border border-white/10 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-base font-medium text-white">
                      {prosflowData.founder.name}
                    </p>
                    <span className="mono-label text-[10px] text-accent">
                      {prosflowData.founder.role}
                    </span>
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    {prosflowData.founder.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Interactive Area: Core Workflow Explorer + Live Interactive Simulator */}
        <div className="rounded-card bg-surface border border-border p-6 md:p-10 shadow-dark space-y-8">
          {/* Interactive Header & Sample Prospect Switcher */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
            <div className="space-y-1">
              <span className="mono-label text-xs text-accent">
                Interactive Workflow Walkthrough
              </span>
              <h3 className="text-xl md:text-2xl font-medium text-text">
                Explore the 5-Step Prospect-to-Client Engine
              </h3>
            </div>

            {/* Prospect Selector */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-text-faint mr-1">
                Sample Prospect:
              </span>
              {prosflowData.prospects.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedProspectIdx(idx);
                    setSelectedPriorityIdx(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-pill text-xs font-mono transition-all cursor-pointer ${
                    selectedProspectIdx === idx
                      ? "bg-accent text-white shadow-glow-sm"
                      : "bg-bg border border-border text-text-muted hover:text-text"
                  }`}
                >
                  {item.domain}
                </button>
              ))}
            </div>
          </div>

          {/* 12-Col Interactive Split: 5 Steps Selector (Left) + Live Screen Preview (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 5 Cols: Clickable 5 Core Steps */}
            <div className="lg:col-span-5 space-y-2.5">
              {prosflowData.steps.map((step, idx) => {
                const Icon = stepIcons[idx] || Globe;
                const isActive = activeStepIdx === idx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`w-full text-left p-4 rounded-img border transition-all duration-200 cursor-pointer flex items-start gap-3.5 ${
                      isActive
                        ? "bg-bg border-accent shadow-glow-sm"
                        : "bg-bg/40 border-border hover:bg-bg/80 hover:border-white/20"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-accent text-white"
                          : "bg-surface text-text-muted border border-border"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            isActive ? "text-accent" : "text-text-faint"
                          }`}
                        >
                          STEP {step.number}
                        </span>
                      </div>
                      <h4 className="text-sm md:text-base font-medium text-text">
                        {step.title}
                      </h4>
                      {isActive && (
                        <p className="text-xs md:text-sm text-text-muted leading-relaxed pt-1">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols: Interactive App Frame responding to active step */}
            <div className="lg:col-span-7 rounded-card bg-[#0E0F13] border border-white/10 overflow-hidden shadow-dark">
              {/* Mock App Top Browser Chrome */}
              <div className="px-5 py-3.5 bg-[#15171D] border-b border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="ml-2 text-xs font-mono text-text-faint truncate">
                    {activeStep.id === "convert" || activeStep.id === "space"
                      ? prospect.shareSlug
                      : `app.prosflow.io/${activeStep.id}/${prospect.domain}`}
                  </span>
                </div>
                <span className="mono-label text-[10px] px-2.5 py-0.5 rounded-pill bg-accent/15 text-accent border border-accent/25 shrink-0">
                  {activeStep.shortTitle}
                </span>
              </div>

              {/* Dynamic Screen Body */}
              <div className="p-6 md:p-8 min-h-[390px] flex flex-col justify-between space-y-6">
                {/* STEP 01: Prospect Website Auditing */}
                {activeStep.id === "audit" && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                      <div>
                        <p className="mono-label text-[10px] text-accent">
                          Live Website Audit
                        </p>
                        <h4 className="text-lg font-medium text-white">
                          {prospect.brand} ({prospect.domain})
                        </h4>
                      </div>
                      <span className="px-3 py-1 rounded-pill bg-surface border border-border text-xs font-mono text-text-muted">
                        {prospect.industry}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {prospect.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="p-3.5 rounded-img bg-[#171920] border border-white/10 space-y-2"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-text font-medium">{metric.label}</span>
                            <span className="font-mono text-accent">{metric.score}/100</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-accent transition-all duration-500"
                              style={{ width: `${metric.score}%` }}
                            />
                          </div>
                          <p className="text-[11px] font-mono text-text-faint">
                            Flag: {metric.status}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 02: Actionable Insights & Recommendations */}
                {activeStep.id === "insights" && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between p-4 rounded-img bg-[#171920] border border-white/10">
                      <div className="space-y-1">
                        <p className="mono-label text-[10px] text-text-faint">
                          Overall Performance Grade
                        </p>
                        <p className="text-sm text-text-muted">
                          Current Score:{" "}
                          <span className="text-white font-semibold">{prospect.score}/100</span>{" "}
                          → Post-Fix Potential:{" "}
                          <span className="text-accent font-semibold">
                            {prospect.potentialScore}/100
                          </span>
                        </p>
                      </div>
                      <div className="w-14 h-14 rounded-2xl bg-accent/15 border border-accent/40 flex items-center justify-center text-2xl font-bold text-accent font-mono shrink-0">
                        {prospect.grade}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <p className="mono-label text-[10px] text-text-faint">
                        Click a recommendation to inspect impact:
                      </p>
                      {prospect.recommendations.map((rec, rIdx) => {
                        const selected = selectedPriorityIdx === rIdx;
                        return (
                          <button
                            key={rec.area}
                            type="button"
                            onClick={() => setSelectedPriorityIdx(rIdx)}
                            className={`w-full text-left p-4 rounded-img border transition-all cursor-pointer ${
                              selected
                                ? "bg-[#191B23] border-accent"
                                : "bg-[#15171D] border-white/10 hover:border-white/25"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <div className="flex items-center gap-2">
                                <AlertTriangle className="w-3.5 h-3.5 text-accent" />
                                <span className="text-sm font-medium text-white">
                                  {rec.area}
                                </span>
                              </div>
                              <span className="mono-label text-[10px] px-2 py-0.5 rounded-pill bg-accent/15 text-accent">
                                {rec.priority}
                              </span>
                            </div>
                            <p className="text-xs text-text-muted">{rec.issue}</p>
                            {selected && (
                              <p className="text-xs font-mono text-accent mt-2 pt-2 border-t border-white/10">
                                Expected Impact: {rec.impact}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 03: Sales Script Generation */}
                {activeStep.id === "script" && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex p-1 rounded-pill bg-[#171920] border border-white/10">
                        {[
                          { key: "loom", label: "Loom Opener" },
                          { key: "talkingPoints", label: "Talking Points" },
                          { key: "blueprint", label: "Service Blueprint" },
                        ].map((tab) => (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => setScriptTab(tab.key as any)}
                            className={`px-3 py-1.5 rounded-pill text-[11px] font-mono transition-colors cursor-pointer ${
                              scriptTab === tab.key
                                ? "bg-accent text-white"
                                : "text-text-muted hover:text-white"
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      {scriptTab === "loom" && (
                        <button
                          type="button"
                          onClick={handleCopyScript}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-[#171920] border border-white/10 text-xs font-mono text-text-muted hover:text-accent cursor-pointer"
                        >
                          {copiedScript ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-green-400" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-accent" />
                              <span>Copy Script</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div className="p-5 rounded-img bg-[#171920] border border-white/10 space-y-3 min-h-[210px]">
                      {scriptTab === "loom" && (
                        <>
                          <p className="mono-label text-[10px] text-accent">
                            Suggested Word-for-Word Outreach Script
                          </p>
                          <p className="text-sm md:text-base text-white leading-relaxed">
                            {prospect.scripts.loom}
                          </p>
                        </>
                      )}

                      {scriptTab === "talkingPoints" && (
                        <div className="space-y-3">
                          <p className="mono-label text-[10px] text-accent">
                            Audit-Backed Discovery Tactics
                          </p>
                          <ul className="space-y-2.5">
                            {prospect.scripts.talkingPoints.map((pt, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-sm text-white/90"
                              >
                                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {scriptTab === "blueprint" && (
                        <div className="space-y-3">
                          <p className="mono-label text-[10px] text-accent">
                            Recommended Delivery Blueprint
                          </p>
                          <p className="text-sm md:text-base text-white leading-relaxed font-mono">
                            {prospect.scripts.blueprint}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 04: Shareable Sales Space */}
                {activeStep.id === "space" && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-img bg-[#171920] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="mono-label text-[10px] text-accent">
                          Prepared Exclusively For
                        </span>
                        <h4 className="text-lg font-medium text-white">
                          {prospect.brand} — Growth Presentation
                        </h4>
                      </div>
                      <span className="px-3 py-1 rounded-pill bg-accent/15 text-accent text-xs font-mono border border-accent/25">
                        Ready to Share
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {/* Embedded Loom Walkthrough Mock */}
                      <div className="p-4 rounded-img bg-[#171920] border border-white/10 flex flex-col justify-between space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="mono-label text-[10px] text-text-faint">
                            Loom Walkthrough
                          </span>
                          <span className="text-[11px] font-mono text-accent">02:18</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center shrink-0">
                            <Play className="w-4 h-4 fill-white ml-0.5" />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-white">
                              Audit &amp; Concept Walkthrough
                            </p>
                            <p className="text-[11px] text-text-faint">
                              Recorded by {prosflowData.founder.name}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Service Offer Card */}
                      <div className="p-4 rounded-img bg-[#171920] border border-white/10 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="mono-label text-[10px] text-text-faint">
                            Tailored Offer
                          </span>
                          <span className="text-[11px] font-mono text-accent">
                            {prospect.offer.timeline}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-white">
                          {prospect.offer.package}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {prospect.offer.deliverables.map((del) => (
                            <span
                              key={del}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-text-muted"
                            >
                              {del}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 05: Convert Prospects into Clients */}
                {activeStep.id === "convert" && (
                  <div className="space-y-5">
                    <div className="p-5 rounded-img bg-[#171920] border border-accent/35 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <Link2 className="w-4 h-4 text-accent" />
                          <span className="text-sm font-mono text-white">
                            https://{prospect.shareSlug}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyShareLink}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-pill bg-accent hover:bg-accent-strong text-white text-xs font-mono cursor-pointer transition-colors"
                        >
                          {copiedLink ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Link Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy 1-Link Space</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                        Prospect opens one clean link showing their website problems, Loom video breakdown, tailored redesign demo, and next step to start.
                      </p>
                    </div>

                    {/* Prospect Activity Signals */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3.5 rounded-img bg-[#171920] border border-white/10 space-y-1">
                        <div className="flex items-center gap-1.5 text-accent text-xs font-mono">
                          <Eye className="w-3.5 h-3.5" />
                          <span>Viewed Space</span>
                        </div>
                        <p className="text-xs text-white">2 minutes ago</p>
                      </div>
                      <div className="p-3.5 rounded-img bg-[#171920] border border-white/10 space-y-1">
                        <div className="flex items-center gap-1.5 text-accent text-xs font-mono">
                          <Play className="w-3.5 h-3.5" />
                          <span>Loom Watch</span>
                        </div>
                        <p className="text-xs text-white">96% completed</p>
                      </div>
                      <div className="p-3.5 rounded-img bg-[#171920] border border-white/10 space-y-1">
                        <div className="flex items-center gap-1.5 text-accent text-xs font-mono">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Conversion</span>
                        </div>
                        <p className="text-xs text-white">Call Booked</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Step Navigation Bar inside Simulator */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-text-faint">
                    Step {activeStep.number} of 05
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStepIdx((prev) => (prev + 1) % prosflowData.steps.length)
                    }
                    className="inline-flex items-center gap-1.5 text-accent hover:underline cursor-pointer"
                  >
                    <span>
                      Next:{" "}
                      {
                        prosflowData.steps[
                          (activeStepIdx + 1) % prosflowData.steps.length
                        ].shortTitle
                      }
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
