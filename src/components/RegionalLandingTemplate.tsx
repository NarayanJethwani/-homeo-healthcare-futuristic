import Link from "next/link";
import { CalendarCheck, MapPin, ShieldCheck, MessageCircle, Globe } from "lucide-react";
import { JsonLd, MEDICAL_ORGANIZATION_SCHEMA } from "./JsonLd";

export interface RegionalLandingContent {
  lang: "hi" | "mr";
  badge: string;
  h1: string;
  subtitle: string;
  bookCta: string;
  whatsappCta: string;
  switchLabel: string;
  switchHref: string;
  specialtiesTitle: string;
  specialties: string[];
  pathwayTitle: string;
  pathwaySteps: { title: string; desc: string }[];
  clinicsTitle: string;
  clinics: { name: string; address: string; hours: string }[];
  safetyTitle: string;
  safetyText: string;
}

export default function RegionalLandingTemplate({
  content,
}: {
  content: RegionalLandingContent;
}) {
  const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918446056789"}`;

  return (
    <div lang={content.lang} className="pt-32 pb-24 px-6 relative">
      <JsonLd data={MEDICAL_ORGANIZATION_SCHEMA} />

      <div className="max-w-5xl mx-auto space-y-14">
        {/* Language Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-mint/25 text-xs font-bold text-mint">
            {content.badge}
          </span>
          <div className="inline-flex items-center gap-2 text-xs font-bold">
            <Globe className="w-3.5 h-3.5 text-mint" />
            <Link href="/" className="text-slate-600 hover:text-mint-dark">
              English
            </Link>
            <span className="text-slate-300">·</span>
            <Link href={content.switchHref} className="text-mint-dark hover:underline">
              {content.switchLabel}
            </Link>
          </div>
        </div>

        {/* Hero */}
        <header className="space-y-5">
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[#1A2421] dark:text-white leading-tight">
            {content.h1}
          </h1>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {content.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/#booking"
              className="inline-flex items-center gap-2 rounded-full bg-mint hover:bg-mint-dark text-white px-6 py-3 text-xs font-bold tracking-wider transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              {content.bookCta}
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/5 hover:bg-mint/10 px-6 py-3 text-xs font-bold text-mint-dark dark:text-mint transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {content.whatsappCta}
            </a>
          </div>
        </header>

        {/* Specialties */}
        <section className="glass-panel rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-7 md:p-9 space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[#1A2421] dark:text-white">
            {content.specialtiesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {content.specialties.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-mint/20 bg-mint/5 px-4 py-3 text-sm font-semibold text-[#1A2421] dark:text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* 3-Step Pathway */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[#1A2421] dark:text-white">
            {content.pathwayTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {content.pathwaySteps.map((step, i) => (
              <div
                key={step.title}
                className="glass-panel rounded-2xl border border-slate-200/70 dark:border-slate-800/70 p-6 space-y-2"
              >
                <span className="inline-flex w-7 h-7 rounded-full bg-mint text-white text-xs font-bold items-center justify-center">
                  {i + 1}
                </span>
                <h3 className="text-base font-bold text-[#1A2421] dark:text-white">
                  {step.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Clinics */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[#1A2421] dark:text-white">
            {content.clinicsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {content.clinics.map((clinic) => (
              <div
                key={clinic.name}
                className="glass-panel rounded-2xl border border-slate-200/70 dark:border-slate-800/70 p-6 space-y-2"
              >
                <div className="flex items-center gap-2 text-mint font-bold text-sm">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{clinic.name}</span>
                </div>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300">
                  {clinic.address}
                </p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {clinic.hours}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety */}
        <section className="rounded-3xl border border-amber-500/25 bg-amber-500/5 p-6 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <ShieldCheck className="w-4 h-4" />
            {content.safetyTitle}
          </div>
          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {content.safetyText}
          </p>
        </section>
      </div>
    </div>
  );
}
