import type { Metadata } from "next";
import ConditionLandingTemplate from "@/components/ConditionLandingTemplate";

export const metadata: Metadata = {
  title: "Homeopathy for Eczema in Pune | Homeo Healthcare",
  description:
    "Physician-led constitutional homeopathic care for eczema and chronic skin sensitivity in Baner, Pune & online with Dr. Narayan Jethwani.",
  alternates: {
    canonical: "https://homeo.healthcare/homeopathy-for-eczema-pune",
  },
};

export default function EczemaPunePage() {
  return (
    <ConditionLandingTemplate
      config={{
        slug: "homeopathy-for-eczema-pune",
        badge: "Dermatology & Skin Care · Pune & Online",
        h1: "Homeopathy for Eczema & Chronic Skin Care in Pune",
        subtitle:
          "Individualized constitutional assessment for atopic eczema, recurring dry patches, itching flare-ups, and skin barrier sensitivity—in Baner, Pune or via video consultation.",
        overviewTitle: "Understanding Chronic Eczema Beyond Surface Symptoms",
        overviewParagraphs: [
          "Eczema and recurring dermatitis often fluctuate with weather shifts, stress, sleep disruption, and barrier dryness. Rather than relying solely on repeated suppression, constitutional homeopathic care looks at your full trigger profile, itching modalities, thermal sensitivity, and family history.",
          "At our Baner, Pune clinics and online consultations, Dr. Narayan Jethwani evaluates skin patterns alongside lifestyle, digestive health, and prior topical treatments so expectations remain realistic and transparent.",
          "Patients already using prescribed emollients or dermatological creams continue their skin barrier routine safely while constitutional remedies are monitored over structured 4-to-12-week follow-ups.",
        ],
        approachPoints: [
          {
            title: "Trigger & Modality Mapping",
            desc: "Detailed review of heat/sweat aggravation, nocturnal itching, stress links, and seasonal flare patterns.",
          },
          {
            title: "Barrier-Safe Continuity",
            desc: "We never advise abrupt withdrawal of prescribed dermatological treatments; care is coordinated responsibly.",
          },
          {
            title: "Structured Follow-Ups",
            desc: "Regular check-ins track itch intensity, sleep quality, and flare frequency over time.",
          },
        ],
        safetyNote:
          "Never stop prescribed topical steroids or dermatological medications abruptly without consulting your prescribing dermatologist. Homeopathic care is non-emergency and individualized; clinical timelines vary.",
        relatedKnowledgeHref: "/knowledge/case-studies/eczema-constitutional-recovery",
        relatedKnowledgeLabel: "Read Eczema Case Record",
        faqs: [
          {
            question: "Can I consult for eczema online from outside Pune?",
            answer:
              "Yes. Video consultations allow clear visual review along with high-resolution photos you share securely prior to your appointment.",
          },
          {
            question: "Should I stop using moisturizers or prescribed creams?",
            answer:
              "Continue daily barrier moisturizers and any physician-prescribed topical care unless your prescribing doctor advises otherwise.",
          },
          {
            question: "How long does constitutional skin care typically take?",
            answer:
              "Chronically recurring skin concerns are generally reviewed over 8 to 16 weeks of structured follow-up, depending on duration and prior treatments.",
          },
        ],
      }}
    />
  );
}
