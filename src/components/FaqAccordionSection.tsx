"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { HOMEPAGE_FAQS } from "./JsonLd";

export default function FaqAccordionSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-label="Frequently Asked Questions"
      className="py-20 px-6 relative"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-mint">
            Common Questions
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-[#1A2421] dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300">
            Clear answers about safety, timelines, online consultations, and remedy delivery.
          </p>
        </div>

        <div className="space-y-3">
          {HOMEPAGE_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="glass-panel rounded-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden transition-colors hover:border-mint/40"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm md:text-base font-bold text-[#1A2421] dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-mint shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/50 dark:border-slate-800/50">
                    <p className="pt-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/knowledge/faqs"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mint-dark dark:text-mint hover:underline underline-offset-4"
          >
            View all clinical FAQs in Knowledge Hub
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
