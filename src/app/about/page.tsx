import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import KnowledgePageLayout from "@/features/knowledge/components/KnowledgePageLayout";
import MedicalDisclaimer from "@/features/knowledge/components/MedicalDisclaimer";
import { JsonLd, MEDICAL_ORGANIZATION_SCHEMA } from "@/components/JsonLd";
import { ArrowRight, Stethoscope, Cpu, History, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "About Dr. Jethwani & Clinic Philosophy | Homeo Healthcare",
  description:
    "Learn about Homeo Healthcare's 2005 founding as Ramkrishna Consultancy in Baner, Pune, our physicians, and our evidence-informed homeopathic care.",
  alternates: {
    canonical: "https://homeo.healthcare/about",
  },
};

export default function AboutPage() {
  return (
    <KnowledgePageLayout
      title="About Homeo Healthcare"
      subtitle="Bridging classical constitutional homeopathy with modern diagnostic systems, structured outcome tracking, and compassionate physician-led care."
      backLink="/"
      backText="Back to Home"
    >
      <JsonLd data={MEDICAL_ORGANIZATION_SCHEMA} />
      <div className="mt-8 space-y-10 text-neutral-800 dark:text-neutral-300 leading-relaxed">
        {/* Origin Story */}
        <section className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mint">
            <History className="w-4 h-4" /> Our Journey Since 2005
          </div>
          <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            From Ramkrishna Consultancy to Homeo Healthcare
          </h3>
          <p>
            Our clinical journey began in April 2005 with the founding of{" "}
            <strong>Ramkrishna Homeopathic Consultancy</strong> on Baner Road in
            Pune. Over two decades and more than 10,000 patient consultations,
            our practice evolved into <strong>Homeo Healthcare</strong>—expanding
            to our modern consultation centre at Pyramid Axis, Baner, alongside
            telehealth consultations for patients across India and worldwide.
          </p>
          <p>
            While our tools and digital infrastructure have grown, our core
            commitment remains unchanged: unhurried case taking, honest
            prognosis, and individualized constitutional prescribing.
          </p>
        </section>

        {/* First-Person Philosophy */}
        <section className="p-6 rounded-3xl border border-mint/25 bg-mint/5 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mint-dark dark:text-mint">
            <HeartHandshake className="w-4 h-4" /> Clinical Philosophy
          </div>
          <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            Dr. Narayan Jethwani&apos;s Approach to Care
          </h3>
          <blockquote className="text-sm md:text-base italic text-neutral-700 dark:text-neutral-200 border-l-2 border-mint pl-4 space-y-2">
            <p>
              &ldquo;When a patient comes to us with a chronic skin, digestive,
              thyroid, or joint concern, they are rarely looking for another
              quick label. They want someone to connect the dots across their
              sleep, stress, metabolism, and medical history.&rdquo;
            </p>
            <p>
              &ldquo;Homeopathy works best when it is grounded in clinical
              discipline—tracking objective lab markers, respecting ongoing
              conventional medications, and giving patients realistic timelines
              from day one.&rdquo;
            </p>
          </blockquote>
        </section>

        {/* The Clinical Team */}
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mint">
            <Stethoscope className="w-4 h-4" /> Our Physicians
          </div>
          <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            Physician-Led Care Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 not-prose">
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-slate-900/50 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-mint">
                Founder &amp; Senior Consultant
              </p>
              <h4 className="text-lg font-bold text-neutral-900 dark:text-white">
                Dr. Narayan Jethwani
              </h4>
              <p className="text-xs font-semibold text-neutral-500">
                MD (Hom.), BHMS · 20+ Years Experience
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Specializes in complex chronic skin, respiratory, autoimmune,
                gastrointestinal, and endocrine conditions using classical
                repertorisation and biomarker-guided follow-up.
              </p>
              <Link
                href="/dr-narayan-jethwani"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-mint-dark dark:text-mint hover:underline pt-1"
              >
                View full profile <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-slate-900/50 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                Consultant Physician
              </p>
              <h4 className="text-lg font-bold text-neutral-900 dark:text-white">
                Dr. Pooja Jethwani
              </h4>
              <p className="text-xs font-semibold text-neutral-500">
                BHMS, PGDEMS · 15+ Years Experience
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Focuses on women&apos;s hormonal health (PCOS, thyroid,
                menstrual care), pediatric immunity, dermatology, and gentle
                constitutional family medicine.
              </p>
              <Link
                href="/dr-pooja-jethwani"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline pt-1"
              >
                View full profile <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Technology & Evidence */}
        <section className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mint">
            <Cpu className="w-4 h-4" /> Clinical Decision Support
          </div>
          <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            Technology-Assisted Constitutional Repertorisation
          </h3>
          <p>
            We combine classical repertory analysis (Kent&apos;s and
            Boericke&apos;s Materia Medica) with structured digital intake,
            AI-assisted clinical decision support, and longitudinal symptom
            tracking. All clinical pathways are aligned with published
            observational research and safety guidelines—never advising patients
            to stop existing prescribed medications unilaterally.
          </p>
        </section>
      </div>

      <MedicalDisclaimer />
    </KnowledgePageLayout>
  );
}
