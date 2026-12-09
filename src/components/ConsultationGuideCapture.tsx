"use client";

import { useState } from "react";
import { FileText, CheckCircle2, Mail, ArrowRight } from "lucide-react";

const CHECKLIST_ITEMS = [
  "List your top 2–3 primary symptoms, when they started, and what makes them better or worse (heat, cold, time of day, stress).",
  "Keep your latest lab reports (CBC, Thyroid/TSH, HbA1c, Vitamin D/B12, or ultrasound) handy to share during review.",
  "Note all current prescribed medications and supplements—never stop existing medicines before your consultation.",
  "Jot down sleep patterns, digestion, energy dips, and emotional stressors from the past 3–6 months.",
];

export default function ConsultationGuideCapture() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "unlocked" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/public/guide-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Could not unlock guide.");
      }
      setStatus("unlocked");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Please enter a valid email.");
    }
  };

  return (
    <section
      aria-label="Consultation Preparation Guide"
      className="py-12 px-6 relative"
    >
      <div className="max-w-5xl mx-auto glass-panel rounded-[32px] border border-mint/25 bg-gradient-to-br from-mint/10 via-white/70 to-aqua/10 dark:from-mint/10 dark:via-slate-900/70 dark:to-aqua/10 p-7 md:p-10">
        {status === "unlocked" ? (
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              Guide Unlocked — Ready for Your Consultation
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#1A2421] dark:text-white">
              Understanding Your Homeopathic Consultation: 4-Step Checklist
            </h3>
            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              {CHECKLIST_ITEMS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-mint text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mint-dark dark:text-mint">
                <FileText className="w-4 h-4" />
                Free Patient Preparation Guide
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#1A2421] dark:text-white">
                Not Ready to Book Yet? Get Our Consultation Preparation Guide
              </h3>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Learn what Dr. Narayan Jethwani evaluates during a 45-minute constitutional intake, which lab reports to keep ready, and what realistic timelines look like.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="lg:col-span-5 space-y-3"
            >
              <input
                type="text"
                placeholder="First name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-sm text-[#1A2421] dark:text-white outline-none focus:border-mint"
              />
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-sm text-[#1A2421] dark:text-white outline-none focus:border-mint"
                />
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-mint hover:bg-mint-dark text-white px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === "submitting" ? "Unlocking..." : "Get Preparation Checklist"}
                <ArrowRight className="w-4 h-4" />
              </button>
              {status === "error" && (
                <p className="text-xs font-semibold text-red-600 dark:text-red-400">
                  {errorMsg}
                </p>
              )}
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                No spam. Used only to share clinic preparation guidance.
              </p>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
