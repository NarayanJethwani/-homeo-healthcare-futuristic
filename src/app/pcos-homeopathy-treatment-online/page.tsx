import type { Metadata } from "next";
import ConditionLandingTemplate from "@/components/ConditionLandingTemplate";

export const metadata: Metadata = {
  title: "PCOS Homeopathy Consultation Online | Homeo Healthcare",
  description:
    "Individualized homeopathic care for PCOS, irregular cycles, and hormonal balance with Dr. Pooja Jethwani & Dr. Narayan Jethwani—online & in Pune.",
  alternates: {
    canonical: "https://homeo.healthcare/pcos-homeopathy-treatment-online",
  },
};

export default function PcosOnlinePage() {
  return (
    <ConditionLandingTemplate
      config={{
        slug: "pcos-homeopathy-treatment-online",
        badge: "Women's Health & Hormones · Online & Pune",
        h1: "PCOS & Hormonal Homeopathy Consultation Online",
        subtitle:
          "Compassionate, lab-informed constitutional care for irregular menstrual cycles, PCOS-related skin/hair concerns, and metabolic wellbeing.",
        overviewTitle: "A Whole-Person Approach to PCOS & Cycle Rhythm",
        overviewParagraphs: [
          "Polycystic Ovary Syndrome (PCOS) affects cycle regularity, insulin sensitivity, skin clarity, and emotional energy differently in every woman. A one-size-fits-all protocol rarely addresses the full picture.",
          "At Homeo Healthcare, Dr. Pooja Jethwani (BHMS, PGDEMS) and Dr. Narayan Jethwani (MD Hom.) review your ultrasound reports, hormone panels, sleep rhythm, and stress triggers to build an individualized constitutional plan.",
          "Care is paired with practical, sustainable nutrition and movement habits—and respects any ongoing gynecological or endocrinological prescriptions.",
        ],
        approachPoints: [
          {
            title: "Lab & Ultrasound Review",
            desc: "Cycle patterns are evaluated alongside pelvic ultrasound, thyroid, and metabolic markers.",
          },
          {
            title: "Cycle-by-Cycle Tracking",
            desc: "Follow-ups span 3 to 6 menstrual cycles to measure objective shifts in regularity and comfort.",
          },
          {
            title: "Lifestyle Integration",
            desc: "Realistic sleep, protein, and stress guidance without extreme or unsustainable diets.",
          },
        ],
        safetyNote:
          "Existing hormonal or metabolic medications prescribed by your gynecologist or endocrinologist should never be stopped without their guidance. Individual responses vary.",
        relatedKnowledgeHref: "/knowledge/research/pcos-hormonal-observational-evidence",
        relatedKnowledgeLabel: "Read PCOS Research Summary",
        faqs: [
          {
            question: "Do I need recent blood tests or an ultrasound before booking?",
            answer:
              "If you have recent reports (within 6 months), upload or share them during intake. If not, your physician will advise which baseline tests are helpful.",
          },
          {
            question: "Can I consult Dr. Pooja Jethwani online?",
            answer:
              "Yes. Online video consultations are available across India and internationally, with tracked remedy dispatch where eligible.",
          },
          {
            question: "How many months should I plan for PCOS follow-up?",
            answer:
              "Hormonal rhythm is typically assessed across 3 to 6 months of structured constitutional reviews.",
          },
        ],
      }}
    />
  );
}
