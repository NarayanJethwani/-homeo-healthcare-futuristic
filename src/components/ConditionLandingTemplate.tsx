"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  MapPin,
  ShieldCheck,
  Video,
} from "lucide-react";
import { JsonLd } from "./JsonLd";

export interface ConditionLandingConfig {
  slug: string;
  badge: string;
  h1: string;
  subtitle: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  approachPoints: { title: string; desc: string }[];
  safetyNote: string;
  faqs: { question: string; answer: string }[];
  relatedKnowledgeHref: string;
  relatedKnowledgeLabel: string;
}

export default function ConditionLandingTemplate({
  config,
}: {
  config: ConditionLandingConfig;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: config.h1,
    description: config.subtitle,
    url: `https://homeo.healthcare/${config.slug}`,
    author: {
      "@type": "Physician",
      name: "Dr. Narayan Jethwani",
    },
  };

  return (
    <div className="pt-32 pb-24 px-6 relative">
      <JsonLd data={[webPageSchema, faqSchema]} />

      <div className="max-w-5xl mx-auto space-y-14">
        {/* Back Link */}
        <div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-mint/20 bg-mint/5 hover:bg-mint/10 text-mint-dark dark:text-mint text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Specialties
          </Link>
        </div>

        {/* Hero Header */}
        <header className="space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-mint/25 text-xs font-bold uppercase tracking-wider text-mint">
            {config.badge}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[#1A2421] dark:text-white leading-tight">
            {config.h1}
          </h1>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {config.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/#booking"
              className="inline-flex items-center gap-2 rounded-full bg-mint hover:bg-mint-dark text-white px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              Book Consultation
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 hover:border-mint px-5 py-3 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
            >
              <MapPin className="w-4 h-4 text-mint" />
              Baner, Pune Clinics &amp; Hours
            </Link>
            <Link
              href={config.relatedKnowledgeHref}
              className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/5 px-5 py-3 text-xs font-semibold text-mint-dark dark:text-mint hover:bg-mint/10 transition-colors"
            >
              {config.relatedKnowledgeLabel}
            </Link>
          </div>
        </header>

        {/* Clinical Overview */}
        <section className="glass-panel rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-7 md:p-10 space-y-4">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1A2421] dark:text-white">
            {config.overviewTitle}
          </h2>
          <div className="space-y-4 text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {config.overviewParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {/* Structured Approach */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1A2421] dark:text-white">
            How We Structure Your Care
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {config.approachPoints.map((pt) => (
              <div
                key={pt.title}
                className="glass-panel rounded-2xl border border-slate-200/70 dark:border-slate-800/70 p-6 space-y-2"
              >
                <CheckCircle2 className="w-5 h-5 text-mint" />
                <h3 className="text-base font-bold text-[#1A2421] dark:text-white">
                  {pt.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pt.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety & Telemedicine Strip */}
        <section className="rounded-3xl border border-amber-500/25 bg-amber-500/5 p-6 md:p-8 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <ShieldCheck className="w-4 h-4" />
            Medical Safety &amp; Medication Continuity
          </div>
          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {config.safetyNote}
          </p>
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 pt-1">
            <Video className="w-4 h-4 text-mint" />
            Available in-person in Baner, Pune and via video consultation across India &amp; worldwide.
          </p>
        </section>

        {/* FAQ Accordion */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1A2421] dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {config.faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="glass-panel rounded-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm md:text-base font-bold text-[#1A2421] dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-mint shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/50 dark:border-slate-800/50">
                      <p className="pt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
