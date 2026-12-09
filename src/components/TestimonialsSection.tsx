"use client";

import { useState } from "react";
import { Star, ExternalLink, Quote, ShieldCheck, ChevronDown, ChevronUp } from "lucide-react";

interface PatientReview {
  name: string;
  city: string;
  category: string;
  source: string;
  rating: number;
  quote: string;
}

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/RamKrishna+Homeopathy+Consultancy/@18.5641875,73.7710625,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2bed11f02558f:0x4ea9562b0af24095!8m2!3d18.5641875!4d73.7710625!16s%2Fg%2F1tg33ntn";

const PATIENT_REVIEWS: PatientReview[] = [
  {
    name: "Navneet C.",
    city: "Pune",
    category: "Family Care · 5+ Years",
    source: "Google Review",
    rating: 5,
    quote:
      "My entire family is being treated by Dr. Narayan. My family is visiting him for 5 years and I was never disappointed by his treatment. I have referred him to a couple of my friends and they have very good feedback. Overall my faith in homeopathy has increased ever since I started to visit him.",
  },
  {
    name: "Vaishnavi T.",
    city: "Pune",
    category: "Stress & Sleep Support",
    source: "Google Review",
    rating: 5,
    quote:
      "I have received treatment for stress and sleeplessness from Dr. Jethwani and it helped me so much. Thank you.",
  },
  {
    name: "Vijaykumar D.",
    city: "Pune",
    category: "Allergy & Quality of Life",
    source: "Google Review",
    rating: 5,
    quote:
      "Dr. Narayan has taken good care of my chronic allergy issue. I am very much happy with living a quality life now.",
  },
  {
    name: "Bharti M.",
    city: "Pune",
    category: "Constitutional Care · 3+ Years",
    source: "Google Review",
    rating: 5,
    quote:
      "Dr. Narayan is my go-to person from past 3+ years for any big or small problems. He is a very skilled doctor and always tries to remove the roots of the issues. You have definitely increased my faith in homeopathy.",
  },
  {
    name: "Premsagar R.",
    city: "Pune",
    category: "Ongoing Care",
    source: "Google Review",
    rating: 5,
    quote:
      "Regular patient of the doctor. Very good result with very good communication.",
  },
  {
    name: "Sahil M.",
    city: "Pune",
    category: "Family Care",
    source: "Google Review",
    rating: 5,
    quote:
      "Dr. Narayan is an amazing doctor with great insights and he is a gentleman. My whole family refers everyone to Dr. Narayan. Great experiences!",
  },
  {
    name: "Sunil A.",
    city: "Pune",
    category: "Long-Term Care",
    source: "Google Review",
    rating: 5,
    quote:
      "Very satisfying — slow but definite results. Would like to recommend. Best wishes Dr. N. Jethwani.",
  },
  {
    name: "Ravi M.",
    city: "Pune",
    category: "Root-Cause Care",
    source: "Google Review",
    rating: 5,
    quote:
      "Very experienced doctor — treats ailments from root cause, and similarly a very humble person.",
  },
];

export default function TestimonialsSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll ? PATIENT_REVIEWS : PATIENT_REVIEWS.slice(0, 4);

  return (
    <section
      id="patient-stories"
      aria-label="Patient Experiences and Google Reviews"
      className="py-20 px-6 relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + Google Reviews Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-mint">
              Verified Patient Reviews
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-[#1A2421] dark:text-white leading-tight">
              Trusted by Patients Across Pune &amp; Worldwide
            </h2>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Real patient reviews from our Google Business Profile for RamKrishna Homeopathy Consultancy, Baner, Pune.
            </p>
          </div>

          {/* Google Reviews & External Verification Card */}
          <div className="glass-panel rounded-3xl border border-mint/25 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <span className="text-sm font-extrabold text-amber-600 dark:text-amber-400">
                  4.3
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(4)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 text-amber-500 fill-amber-500"
                    />
                  ))}
                  <Star className="w-3.5 h-3.5 text-amber-500/60 fill-amber-500/40" />
                  <span className="ml-1.5 text-xs font-bold text-[#1A2421] dark:text-white">
                    Google Reviews
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  4.3 ★ from 63 reviews · Baner, Pune
                </p>
              </div>
            </div>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-mint/10 hover:bg-mint/20 text-mint-dark dark:text-mint px-4 py-2 text-xs font-bold transition-colors"
            >
              Read Reviews on Google
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleReviews.map((review) => (
            <article
              key={`${review.name}-${review.category}`}
              className="glass-panel rounded-3xl border border-slate-200/70 dark:border-slate-800/70 p-6 flex flex-col justify-between gap-4 hover:border-mint/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-mint/10 text-mint-dark dark:text-mint px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    {review.category}
                  </span>
                  <Quote className="w-4 h-4 text-mint/50 shrink-0" />
                </div>
                <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 text-amber-500 fill-amber-500"
                    />
                  ))}
                </div>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-[#1A2421] dark:text-white">
                    {review.name}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {review.city}
                  </p>
                </div>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {review.source}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Expand / Collapse + Compliance Note */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/5 hover:bg-mint/10 px-5 py-2.5 text-xs font-bold text-mint-dark dark:text-mint transition-colors cursor-pointer"
          >
            {showAll ? (
              <>
                Show fewer reviews <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                Read all {PATIENT_REVIEWS.length} featured reviews{" "}
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>

          <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-mint shrink-0" />
            Verified public Google reviews. Individual clinical outcomes vary.
          </p>
        </div>
      </div>
    </section>
  );
}
