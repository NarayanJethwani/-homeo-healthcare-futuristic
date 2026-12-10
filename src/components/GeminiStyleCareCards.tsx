"use client";

import { useState } from "react";
import { Check, Sparkles, ArrowRight, ShieldCheck, Info } from "lucide-react";
import {
  CARE_LEVELS_DETAILS,
  calculateContinuityCareTotal,
  type PublicCarePathwayKey,
} from "@/lib/pricingConfig";

interface GeminiStyleCareCardsProps {
  selectedCareLevel: string;
  onSelectPlan: (
    careLevel: PublicCarePathwayKey,
    durationWeeks: number,
    billingCycle: "weekly" | "monthly",
    scrollToConfigurator?: boolean
  ) => void;
}

type DurationTab = 1 | 2 | 4 | 8 | 12;

const DURATION_TABS: { weeks: DurationTab; label: string; badge?: string }[] = [
  { weeks: 1, label: "1 Week" },
  { weeks: 2, label: "2 Weeks" },
  { weeks: 4, label: "4 Weeks", badge: "10% off" },
  { weeks: 8, label: "8 Weeks", badge: "15% off" },
  { weeks: 12, label: "12 Weeks", badge: "20% off" },
];

interface CardTheme {
  eyebrowText: string;
  priceText: string;
  addOnPill: string;
  checkIcon: string;
  hoverBorderBg: string;
  selectedCard: string;
  ctaActive: string;
  ctaIdle: string;
  explainBox: string;
  explainTitle: string;
}

const CARD_THEMES: Record<PublicCarePathwayKey, CardTheme> = {
  mild: {
    eyebrowText: "text-teal-700 dark:text-teal-300",
    priceText: "text-teal-700 dark:text-teal-300",
    addOnPill: "bg-teal-500/15 text-teal-900 dark:text-teal-200 border border-teal-500/30",
    checkIcon: "text-teal-600 dark:text-teal-400",
    hoverBorderBg: "hover:border-teal-400 hover:bg-teal-50/50 dark:hover:bg-teal-950/30 hover:shadow-[0_12px_32px_rgba(20,184,166,0.16)]",
    selectedCard: "ring-2 ring-teal-500 border-teal-500 bg-teal-50/60 dark:bg-teal-950/40 shadow-[0_16px_40px_rgba(20,184,166,0.2)]",
    ctaActive: "bg-teal-600 hover:bg-teal-700 text-white shadow-sm",
    ctaIdle: "border-2 border-teal-400 dark:border-teal-700 bg-white dark:bg-slate-900 text-teal-900 dark:text-teal-200 hover:bg-teal-600 hover:text-white hover:border-teal-600",
    explainBox: "border-teal-300 bg-teal-50/70 dark:border-teal-800 dark:bg-teal-950/40",
    explainTitle: "text-teal-900 dark:text-teal-200",
  },
  chronic_focused: {
    eyebrowText: "text-emerald-700 dark:text-emerald-300",
    priceText: "text-emerald-700 dark:text-emerald-300",
    addOnPill: "bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 border border-emerald-500/30",
    checkIcon: "text-emerald-600 dark:text-emerald-400",
    hoverBorderBg: "hover:border-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 hover:shadow-[0_12px_32px_rgba(16,185,129,0.16)]",
    selectedCard: "ring-2 ring-emerald-500 border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/40 shadow-[0_16px_40px_rgba(16,185,129,0.2)]",
    ctaActive: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm",
    ctaIdle: "border-2 border-emerald-400 dark:border-emerald-700 bg-white dark:bg-slate-900 text-emerald-900 dark:text-emerald-200 hover:bg-emerald-600 hover:text-white hover:border-emerald-600",
    explainBox: "border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/40",
    explainTitle: "text-emerald-900 dark:text-emerald-200",
  },
  moderate: {
    eyebrowText: "text-sky-700 dark:text-sky-300",
    priceText: "text-sky-700 dark:text-sky-300",
    addOnPill: "bg-sky-500/15 text-sky-900 dark:text-sky-200 border border-sky-500/30",
    checkIcon: "text-sky-600 dark:text-sky-400",
    hoverBorderBg: "hover:border-sky-400 hover:bg-sky-50/50 dark:hover:bg-sky-950/30 hover:shadow-[0_12px_32px_rgba(14,165,233,0.16)]",
    selectedCard: "ring-2 ring-sky-500 border-sky-500 bg-sky-50/60 dark:bg-sky-950/40 shadow-[0_16px_40px_rgba(14,165,233,0.2)]",
    ctaActive: "bg-sky-600 hover:bg-sky-700 text-white shadow-sm",
    ctaIdle: "border-2 border-sky-400 dark:border-sky-700 bg-white dark:bg-slate-900 text-sky-900 dark:text-sky-200 hover:bg-sky-600 hover:text-white hover:border-sky-600",
    explainBox: "border-sky-300 bg-sky-50/70 dark:border-sky-800 dark:bg-sky-950/40",
    explainTitle: "text-sky-900 dark:text-sky-200",
  },
  focused: {
    eyebrowText: "text-violet-700 dark:text-violet-300",
    priceText: "text-violet-700 dark:text-violet-300",
    addOnPill: "bg-violet-500/15 text-violet-900 dark:text-violet-200 border border-violet-500/30",
    checkIcon: "text-violet-600 dark:text-violet-400",
    hoverBorderBg: "hover:border-violet-400 hover:bg-violet-50/50 dark:hover:bg-violet-950/30 hover:shadow-[0_12px_32px_rgba(139,92,246,0.16)]",
    selectedCard: "ring-2 ring-violet-500 border-violet-500 bg-violet-50/60 dark:bg-violet-950/40 shadow-[0_16px_40px_rgba(139,92,246,0.2)]",
    ctaActive: "bg-violet-600 hover:bg-violet-700 text-white shadow-sm",
    ctaIdle: "border-2 border-violet-400 dark:border-violet-700 bg-white dark:bg-slate-900 text-violet-900 dark:text-violet-200 hover:bg-violet-600 hover:text-white hover:border-violet-600",
    explainBox: "border-violet-300 bg-violet-50/70 dark:border-violet-800 dark:bg-violet-950/40",
    explainTitle: "text-violet-900 dark:text-violet-200",
  },
};

const PLAN_CARDS: {
  key: PublicCarePathwayKey;
  eyebrow: string;
  addOnPrice: string;
  introLabel?: string;
  highlights: string[];
  footnote?: string;
}[] = [
  {
    key: "mild",
    eyebrow: "Short-Term Relief",
    addOnPrice: "+₹500 / wk mild add-on",
    highlights: [
      "Physician consultation & clinical assessment",
      "Individualized non-emergency acute plan",
      "Documented safety & red-flag review",
      "Standard follow-up during care period",
    ],
    footnote: "3-day Express option: ₹1,000",
  },
  {
    key: "chronic_focused",
    eyebrow: "1 Organ System",
    addOnPrice: "+₹1,000 / wk mild add-on",
    introLabel: "Everything in Acute Care, plus:",
    highlights: [
      "Focused constitutional mapping for 1 organ system",
      "Targeted remedies & dietary guidance",
      "Scheduled weekly / bi-weekly reassessment",
    ],
  },
  {
    key: "moderate",
    eyebrow: "2 Organ Systems · Popular",
    addOnPrice: "+₹2,000 / wk mild add-on",
    introLabel: "Everything in Single-System, plus:",
    highlights: [
      "Auto-applies when 2 organ systems are involved",
      "Interrelated organ-system synthesis",
      "Regular progress review & plan adjustments",
    ],
  },
  {
    key: "focused",
    eyebrow: "3 Organ Systems · Complete",
    addOnPrice: "+₹3,000 / wk mild add-on",
    introLabel: "Everything in Dual-System, plus:",
    highlights: [
      "Complete systemic care across 3 organ systems",
      "Biomarker & lab report integration",
      "Up to 2–3 doctor-assigned mild secondary concerns",
    ],
  },
];

export default function GeminiStyleCareCards({
  selectedCareLevel,
  onSelectPlan,
}: GeminiStyleCareCardsProps) {
  const [durationWeeks, setDurationWeeks] = useState<DurationTab>(1);

  const activeKey: PublicCarePathwayKey = (
    ["mild", "chronic_focused", "moderate", "focused"].includes(selectedCareLevel)
      ? selectedCareLevel
      : "chronic_focused"
  ) as PublicCarePathwayKey;

  const activeDetail = CARE_LEVELS_DETAILS[activeKey];
  const activeTheme = CARD_THEMES[activeKey];
  const activeCardMeta = PLAN_CARDS.find((c) => c.key === activeKey) || PLAN_CARDS[1];

  const formatINR = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  const getSelectionArgs = (weeks: DurationTab) => ({
    durationValue: weeks <= 2 ? weeks : weeks / 4,
    billingCycle: (weeks <= 2 ? "weekly" : "monthly") as "weekly" | "monthly",
  });

  const handlePanelClick = (key: PublicCarePathwayKey) => {
    const { durationValue, billingCycle } = getSelectionArgs(durationWeeks);
    onSelectPlan(key, durationValue, billingCycle, false);
  };

  return (
    <section
      aria-label="Care Plans Overview"
      className="rounded-[32px] border border-mint/25 bg-gradient-to-b from-mint/[0.08] via-sky-50/60 to-white/85 dark:from-slate-900/90 dark:via-slate-900/70 dark:to-slate-950/90 p-5 sm:p-8 md:p-10 space-y-8"
    >
      {/* Top Header & Segmented Pill Toggle */}
      <div className="flex flex-col items-center text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 border border-mint/30 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-mint-dark dark:text-mint">
          <Sparkles className="w-3.5 h-3.5" />
          Transparent Organ-System Pricing
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1A2421] dark:text-white tracking-tight">
          Choose the Care Depth Your Case Needs
        </h2>
        <p className="text-sm md:text-base text-slate-700 dark:text-slate-200 font-semibold leading-relaxed">
          Click any plan panel below to preview its scope and color-coded explanation, then configure below when ready.
        </p>

        {/* Billing Duration Pill Toggle */}
        <div
          role="tablist"
          aria-label="Care duration"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 shadow-sm"
        >
          {DURATION_TABS.map((tab) => {
            const active = durationWeeks === tab.weeks;
            return (
              <button
                key={tab.weeks}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDurationWeeks(tab.weeks)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                  active
                    ? "bg-[#1A2421] dark:bg-mint text-white shadow-sm"
                    : "text-slate-700 dark:text-slate-300 hover:text-mint-dark"
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-mint/15 text-mint-dark dark:text-mint"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Column Equal-Height Multi-Color Card Grid (Side-by-Side from 1024px+) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 xl:gap-4 items-stretch">
        {PLAN_CARDS.map((card) => {
          const detail = CARE_LEVELS_DETAILS[card.key];
          const theme = CARD_THEMES[card.key];
          const calc = calculateContinuityCareTotal(
            detail.weeklyPrice,
            durationWeeks
          );
          const isSelected = activeKey === card.key;

          return (
            <article
              key={card.key}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              onClick={() => handlePanelClick(card.key)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handlePanelClick(card.key);
                }
              }}
              className={`flex flex-col rounded-3xl bg-white dark:bg-slate-900 p-4 xl:p-5 border-2 transition-all duration-200 hover:-translate-y-1 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-mint ${
                isSelected
                  ? theme.selectedCard
                  : `border-slate-200/90 dark:border-slate-800 shadow-sm ${theme.hoverBorderBg}`
              }`}
            >
              {/* Fixed-Alignment Top Block: Eyebrow -> Title -> Price -> CTA */}
              <div className="flex flex-col">
                <p className={`text-xs font-black uppercase tracking-wider ${theme.eyebrowText}`}>
                  {card.eyebrow}
                </p>

                <h3 className="mt-1.5 text-lg xl:text-xl font-extrabold text-[#1A2421] dark:text-white min-h-[3.5rem] leading-snug">
                  {detail.title}
                </h3>

                {/* Price Block */}
                <div className="mt-2.5 min-h-[4.75rem]">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className={`text-3xl xl:text-4xl font-black tracking-tight ${theme.priceText}`}>
                      {formatINR(calc.total)}
                    </span>
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                      {durationWeeks === 1
                        ? "/ week"
                        : `for ${durationWeeks} weeks`}
                    </span>
                  </div>
                  {calc.discountPercent > 0 ? (
                    <p className="mt-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      <span className="line-through text-slate-400 mr-1.5">
                        {formatINR(calc.listTotal)}
                      </span>
                      Save {calc.discountPercent}% ({formatINR(calc.discountAmount)})
                    </p>
                  ) : (
                    <p className="mt-1.5 text-xs font-bold text-slate-600 dark:text-slate-400">
                      {card.footnote || "Doctor reviews before payment"}
                    </p>
                  )}
                </div>

                {/* Primary CTA (Scrolls to configurator on click) */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const { durationValue, billingCycle } = getSelectionArgs(durationWeeks);
                    onSelectPlan(card.key, durationValue, billingCycle, true);
                  }}
                  className={`mt-4 w-full h-11 rounded-full text-sm font-extrabold tracking-wide inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    isSelected ? theme.ctaActive : theme.ctaIdle
                  }`}
                >
                  {isSelected ? "Configure Below" : "Select & Configure"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Divider + Add-on Rate */}
              <div className="my-5 border-t border-slate-200/80 dark:border-slate-800 pt-4">
                <span className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-extrabold ${theme.addOnPill}`}>
                  {card.addOnPrice}
                </span>
              </div>

              {/* Cumulative Feature List */}
              <div className="space-y-3 text-sm text-slate-800 dark:text-slate-200 flex-1">
                {card.introLabel && (
                  <p className="font-extrabold text-[#1A2421] dark:text-white">
                    {card.introLabel}
                  </p>
                )}
                <ul className="space-y-2.5 font-semibold">
                  {card.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 stroke-[2.5] ${theme.checkIcon}`} />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      {/* Live Color-Coded Plan Explanation Panel (Updates on Card Click) */}
      <div
        aria-live="polite"
        className={`rounded-2xl border-2 p-5 md:p-6 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4 ${activeTheme.explainBox}`}
      >
        <div className="space-y-1.5 max-w-3xl">
          <div className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider ${activeTheme.explainTitle}`}>
            <Info className="w-4 h-4" />
            <span>Selected Plan Explanation · {activeCardMeta.eyebrow}</span>
          </div>
          <h4 className="text-lg font-extrabold text-[#1A2421] dark:text-white">
            {activeDetail.title}
          </h4>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
            {activeDetail.scopeMessage}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            const { durationValue, billingCycle } = getSelectionArgs(durationWeeks);
            onSelectPlan(activeKey, durationValue, billingCycle, true);
          }}
          className={`shrink-0 px-6 py-3 rounded-full text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer ${activeTheme.ctaActive}`}
        >
          Customize Duration &amp; Concerns
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Safety Line */}
      <p className="text-center inline-flex w-full items-center justify-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
        <ShieldCheck className="w-4 h-4 text-mint shrink-0" />
        No payment at this step. Your physician confirms suitability, organ-system scope, and final fee after clinical review.
      </p>
    </section>
  );
}
