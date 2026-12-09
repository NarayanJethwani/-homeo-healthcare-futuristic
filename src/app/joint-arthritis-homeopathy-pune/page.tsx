import type { Metadata } from "next";
import ConditionLandingTemplate from "@/components/ConditionLandingTemplate";

export const metadata: Metadata = {
  title: "Joint & Arthritis Homeopathy Pune | Homeo Healthcare",
  description:
    "Supportive constitutional homeopathic care for morning joint stiffness, knee discomfort, and mobility in Baner, Pune & online.",
  alternates: {
    canonical: "https://homeo.healthcare/joint-arthritis-homeopathy-pune",
  },
};

export default function JointArthritisPunePage() {
  return (
    <ConditionLandingTemplate
      config={{
        slug: "joint-arthritis-homeopathy-pune",
        badge: "Musculoskeletal & Joint Care · Pune & Online",
        h1: "Joint & Arthritis Homeopathy Care in Pune",
        subtitle:
          "Individualized constitutional support for morning stiffness, weather-sensitive joint discomfort, and daily mobility—in Baner, Pune or via video.",
        overviewTitle: "Supporting Comfort & Mobility Without Sedation",
        overviewParagraphs: [
          "Chronic joint stiffness—whether from wear-and-tear osteoarthritis or inflammatory joint conditions—often varies with weather humidity, rest versus movement, and time of day.",
          "In classical homeopathy, these exact modalities guide remedy selection. At Homeo Healthcare, we pair constitutional prescribing with joint-friendly movement habits and respect your orthopedist's or rheumatologist's ongoing treatment plan.",
          "Regular follow-ups track morning stiffness duration, walking comfort, and quality-of-life milestones.",
        ],
        approachPoints: [
          {
            title: "Motion & Weather Modalities",
            desc: "Careful assessment of first-motion stiffness, warmth/cold relief, and seasonal flare patterns.",
          },
          {
            title: "Adjunctive Rheumatology Care",
            desc: "Designed to work alongside prescribed DMARDs, physiotherapy, or supplements.",
          },
          {
            title: "Mobility-Focused Reviews",
            desc: "Progress is measured by practical daily comfort—stairs, walks, and restful sleep.",
          },
        ],
        safetyNote:
          "Never discontinue disease-modifying antirheumatic drugs (DMARDs) or prescribed orthopedic medications without your specialist's approval. Acute joint swelling with fever requires prompt medical evaluation.",
        relatedKnowledgeHref: "/knowledge/research/rheumatoid-arthritis-adjunctive-evidence",
        relatedKnowledgeLabel: "Read Joint Care Research",
        faqs: [
          {
            question: "Can homeopathy be taken alongside physiotherapy and supplements?",
            answer:
              "Yes. Gentle strength training, physiotherapy, and vitamin D/calcium supplementation complement constitutional care well.",
          },
          {
            question: "Is homeopathy a painkiller for acute flares?",
            answer:
              "No. Homeopathy is a constitutional approach aimed at longer-term comfort; acute pain management should follow your physician's advice.",
          },
          {
            question: "Do you offer in-person consultations in Baner, Pune?",
            answer:
              "Yes, at Pyramid Axis and Ramkrishna Consultancy on Baner Road, as well as online video reviews.",
          },
        ],
      }}
    />
  );
}
