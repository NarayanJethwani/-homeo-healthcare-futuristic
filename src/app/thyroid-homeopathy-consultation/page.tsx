import type { Metadata } from "next";
import ConditionLandingTemplate from "@/components/ConditionLandingTemplate";

export const metadata: Metadata = {
  title: "Thyroid Homeopathy Consultation | Homeo Healthcare",
  description:
    "Supportive constitutional homeopathic consultations for thyroid fatigue, weight, and metabolic wellbeing alongside ongoing endocrine care.",
  alternates: {
    canonical: "https://homeo.healthcare/thyroid-homeopathy-consultation",
  },
};

export default function ThyroidConsultationPage() {
  return (
    <ConditionLandingTemplate
      config={{
        slug: "thyroid-homeopathy-consultation",
        badge: "Endocrine & Metabolic Support · Pune & Online",
        h1: "Thyroid Homeopathy Consultation & Adjunctive Care",
        subtitle:
          "Structured constitutional support for persistent fatigue, thermal sensitivity, hair fall, and metabolic balance—safely coordinated with your thyroid medication.",
        overviewTitle: "Supporting Everyday Wellbeing Alongside Thyroid Care",
        overviewParagraphs: [
          "Many patients with hypothyroidism or autoimmune thyroiditis continue to experience daytime fatigue, cold intolerance, sluggish digestion, or mood shifts even when their TSH values are within reference range.",
          "Our physicians take a complete constitutional history—evaluating sleep, stress, energy curves, and lab trends—to support overall symptomatic comfort alongside your endocrinologist's prescribed regimen.",
          "We monitor TSH, Free T3, Free T4, and antibody trends objectively over time and never ask patients to discontinue essential hormone replacement.",
        ],
        approachPoints: [
          {
            title: "Biomarker-Guided Reviews",
            desc: "TSH and thyroid panels are tracked alongside symptom diaries at each follow-up.",
          },
          {
            title: "Safe Medication Synergy",
            desc: "Prescribed levothyroxine or antithyroid drugs are always continued as directed by your doctor.",
          },
          {
            title: "Constitutional Energy Focus",
            desc: "Addresses sleep depth, thermal balance, hair/skin health, and digestive regularity.",
          },
        ],
        safetyNote:
          "Homeopathy does not replace prescribed thyroid hormone replacement. Never adjust or stop levothyroxine or other endocrine medications without your endocrinologist's explicit instruction.",
        relatedKnowledgeHref: "/knowledge/case-studies/thyroid-fatigue-constitutional-support",
        relatedKnowledgeLabel: "Read Thyroid Case Record",
        faqs: [
          {
            question: "Can I take homeopathic remedies with morning levothyroxine?",
            answer:
              "Yes. Simply keep a 30-to-45-minute gap from your morning thyroid tablet on an empty stomach, or take remedies later in the day as advised.",
          },
          {
            question: "Will homeopathy replace my thyroid tablet?",
            answer:
              "No. Essential hormone replacement is continued safely under your endocrinologist's supervision; our focus is supporting overall symptom wellbeing.",
          },
          {
            question: "Is online consultation suitable for thyroid follow-up?",
            answer:
              "Yes, because thyroid care relies heavily on symptom history and periodic blood test review.",
          },
        ],
      }}
    />
  );
}
