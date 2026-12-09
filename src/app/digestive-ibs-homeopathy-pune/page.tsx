import type { Metadata } from "next";
import ConditionLandingTemplate from "@/components/ConditionLandingTemplate";

export const metadata: Metadata = {
  title: "IBS & Digestive Homeopathy Pune | Homeo Healthcare",
  description:
    "Individualized homeopathic care for IBS, chronic bloating, acidity, and GERD in Baner, Pune & online with Dr. Narayan Jethwani.",
  alternates: {
    canonical: "https://homeo.healthcare/digestive-ibs-homeopathy-pune",
  },
};

export default function DigestiveIbsPunePage() {
  return (
    <ConditionLandingTemplate
      config={{
        slug: "digestive-ibs-homeopathy-pune",
        badge: "Gastrointestinal Care · Pune & Online",
        h1: "Homeopathy for IBS, Bloating & Digestive Health in Pune",
        subtitle:
          "Root-cause constitutional evaluation for recurring acidity, GERD, post-meal bloating, and irritable bowel patterns—in Baner, Pune or online.",
        overviewTitle: "Connecting Gut Motility, Stress & Dietary Triggers",
        overviewParagraphs: [
          "Functional digestive concerns such as IBS, chronic bloating, and acid reflux are closely tied to gut-brain signaling, meal timing, sleep quality, and stress.",
          "During your consultation, Dr. Narayan Jethwani maps exact symptom timings (such as evening bloating or morning urgency), food intolerances, and prior endoscopy or stool reports to select an individualized constitutional remedy.",
          "Practical dietary adjustments are paired with structured follow-ups to reduce symptom unpredictability over time.",
        ],
        approachPoints: [
          {
            title: "Gut-Brain & Stress Mapping",
            desc: "Evaluates how work stress, sleep, and meal intervals influence bowel and reflux patterns.",
          },
          {
            title: "Pragmatic Diet Guidance",
            desc: "Identifies personal trigger foods without overly restrictive long-term elimination.",
          },
          {
            title: "Coordinated GI Safety",
            desc: "Red-flag symptoms are always screened for specialist gastroenterology evaluation.",
          },
        ],
        safetyNote:
          "Unexplained weight loss, persistent severe abdominal pain, or GI bleeding requires immediate in-person gastroenterological evaluation. Never stop prescribed PPIs or GI medications abruptly without medical advice.",
        relatedKnowledgeHref: "/knowledge/research/ibs-symptom-severity-evidence",
        relatedKnowledgeLabel: "Read IBS Research Summary",
        faqs: [
          {
            question: "How is IBS evaluated in homeopathy?",
            answer:
              "We look at stool pattern, bloating timing, thermal preference, stress triggers, and any prior GI investigations to select a constitutional match.",
          },
          {
            question: "Can I continue my current antacids or probiotics?",
            answer:
              "Yes. Existing prescribed medications are continued safely and reviewed with your doctor as comfort stabilizes.",
          },
          {
            question: "Where are your Pune clinics located?",
            answer:
              "Both centres are on Baner Road, Pune (Pyramid Axis and Seema Park), with online consultations also available.",
          },
        ],
      }}
    />
  );
}
