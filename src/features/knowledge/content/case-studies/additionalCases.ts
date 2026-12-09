import { KnowledgeEntity, LocalizedString } from "../../types";

const toLocalized = (en: string): LocalizedString => ({
  en,
  hi: en,
  gu: en,
  mr: en,
  es: en,
  ar: en,
});

function makeCaseStudy(input: {
  id: string;
  slug: string;
  title: string;
  summary: string;
  caseIntake: string;
  repertorization: string;
  prescriptionAndFollowUp: string;
  tags: string[];
  relatedEntities: string[];
  faqs: { question: string; answer: string }[];
}): KnowledgeEntity {
  return {
    id: input.id,
    slug: input.slug,
    entityType: "case-study",
    editorialStatus: "published",
    versionInfo: {
      version: "1.0.0",
      created: "2026-12-09T12:00:00Z",
      updated: "2026-12-09T12:00:00Z",
      reviewed: "2026-12-09T12:00:00Z",
    },
    title: toLocalized(input.title),
    summary: toLocalized(input.summary),
    content: {
      caseIntake: { en: input.caseIntake },
      repertorization: { en: input.repertorization },
      prescriptionAndFollowUp: { en: input.prescriptionAndFollowUp },
      references: ["CIT-0007", "CIT-0022"],
      relatedEntities: input.relatedEntities,
      faqs: input.faqs,
    },
    author: { name: "Dr. Narayan Jethwani", credentials: "MD (Hom)" },
    reviewer: {
      name: "Dr. Narayan Jethwani",
      credentials: "MD (Hom)",
      specialty: "Clinical Repertory & Constitutional Prescribing",
      institution: "Homeo Healthcare Clinic",
    },
    evidenceLevel: "Clinical-Experience",
    tags: input.tags,
    canonicalUrl: `https://homeo.healthcare/knowledge/case-studies/${input.slug}`,
    readingTimeMinutes: 5,
    audience: "patient",
    license: "CC BY-NC-ND 4.0",
    changeLog: ["1.0.0: De-identified observational case record added"],
  };
}

export const ADDITIONAL_CASE_STUDIES: KnowledgeEntity[] = [
  makeCaseStudy({
    id: "CAS-ibs-002",
    slug: "ibs-bloating-constitutional-care",
    title: "Individualized Homeopathic Support in Chronic Bloating & IBS",
    summary:
      "A de-identified 16-week observational case record of post-meal bloating, alternating bowel habits, and evening aggravation managed with Lycopodium.",
    caseIntake:
      "A 34-year-old software engineer presented with 4 years of lower-abdominal distension within 30 minutes of light meals, alternating loose stools and sluggishness, and marked 4–8 PM fatigue. Prior GI workup had ruled out celiac disease and inflammatory bowel disease.",
    repertorization:
      "Repertorial analysis highlighted flatulence in the lower abdomen, 4–8 PM aggravation, desire for warm drinks, and anticipatory work-related stress—strongly matching Lycopodium clavatum.",
    prescriptionAndFollowUp:
      "Lycopodium 200C was prescribed alongside structured meal-timing guidance. At 8-week and 16-week follow-ups, the patient reported a marked reduction in post-meal bloating frequency and more predictable morning bowel comfort.",
    tags: ["Case Study", "Digestive", "IBS", "Lycopodium"],
    relatedEntities: ["DIS-ibs", "REM-lycopodium", "SYM-bloating"],
    faqs: [
      {
        question: "Why was Lycopodium selected for this digestive case?",
        answer:
          "Selection was based on characteristic timing (4–8 PM aggravation), lower-abdominal fullness after small meals, and preference for warm food.",
      },
      {
        question: "Were dietary changes also advised?",
        answer:
          "Yes, regular meal intervals and identifying personal fermentable triggers were paired with constitutional follow-up.",
      },
    ],
  }),
  makeCaseStudy({
    id: "CAS-rhinitis-003",
    slug: "allergic-rhinitis-sinusitis-support",
    title: "Seasonal Allergic Rhinitis & Morning Sneezing Pattern",
    summary:
      "De-identified 12-week case summary documenting reduced morning sneezing paroxysms and nasal congestion with Arsenicum Album.",
    caseIntake:
      "A 31-year-old architect reported 6 years of early-morning sneezing bouts, watery nasal discharge, and sensitivity to dust and cold air conditioning, interfering with sleep quality.",
    repertorization:
      "Key modalities included restlessness, burning nasal irritation, thirst for small sips of warm water, and aggravation after midnight—pointing to Arsenicum album.",
    prescriptionAndFollowUp:
      "Arsenicum album 30C in scheduled intervals with dust-exposure hygiene. Over 12 weeks, the patient reported fewer morning sneezing episodes and reduced reliance on daily rescue antihistamines in coordination with their primary doctor.",
    tags: ["Case Study", "Respiratory", "Allergic Rhinitis", "Arsenicum Album"],
    relatedEntities: ["DIS-allergic-rhinitis", "REM-arsenicum-album"],
    faqs: [
      {
        question: "Did the patient stop antihistamines on day one?",
        answer:
          "No. Existing medications were continued safely and only tapered by the patient's prescribing physician as comfort improved.",
      },
    ],
  }),
  makeCaseStudy({
    id: "CAS-thyroid-004",
    slug: "thyroid-fatigue-constitutional-support",
    title: "Adjunctive Constitutional Care in Hypothyroid Fatigue",
    summary:
      "A 20-week de-identified record of adjunctive homeopathic support alongside ongoing levothyroxine therapy for persistent fatigue and cold intolerance.",
    caseIntake:
      "A 39-year-old teacher on stable levothyroxine presented with lingering morning sluggishness, chilliness, scalp hair shedding, and weight plateau despite TSH values within lab reference range.",
    repertorization:
      "Constitutional assessment noted chilly thermal state, head perspiration during sleep, tendency to mild constipation, and slow recovery from exertion—matching Calcarea carbonica.",
    prescriptionAndFollowUp:
      "Calcarea carbonica 200C was initiated as adjunctive care while continuing her prescribed levothyroxine unchanged. Over 20 weeks, the patient reported steadier daytime energy, improved sleep depth, and reduced hair fall.",
    tags: ["Case Study", "Thyroid", "Endocrine", "Calcarea Carbonica"],
    relatedEntities: ["DIS-hypothyroidism", "REM-calcarea-carbonica"],
    faqs: [
      {
        question: "Is homeopathy used instead of thyroid hormone replacement?",
        answer:
          "No. Prescribed thyroid hormone replacement is continued as directed by the endocrinologist; homeopathy is used as supportive care for overall symptom wellbeing.",
      },
    ],
  }),
  makeCaseStudy({
    id: "CAS-joint-005",
    slug: "knee-stiffness-joint-mobility-care",
    title: "Morning Joint Stiffness & Knee Mobility Support",
    summary:
      "De-identified 14-week observational record of weather-sensitive knee stiffness and first-motion discomfort supported with Rhus Toxicodendron.",
    caseIntake:
      "A 56-year-old retired banker presented with bilateral knee stiffness worse on waking and during monsoon humidity, easing gradually after gentle walking.",
    repertorization:
      "Characteristic 'rusty gate' modality—worse on initial motion and damp weather, better from continued gentle movement and warm compresses—mapped clearly to Rhus toxicodendron.",
    prescriptionAndFollowUp:
      "Rhus toxicodendron 200C alongside low-impact quadriceps strengthening. Over 14 weeks, the patient reported shorter morning stiffness duration and comfortable 30-minute daily walks.",
    tags: ["Case Study", "Joint Care", "Osteoarthritis", "Rhus Tox"],
    relatedEntities: ["DIS-osteoarthritis", "REM-rhus-toxicodendron"],
    faqs: [
      {
        question: "What makes Rhus Tox relevant to morning stiffness?",
        answer:
          "In classical repertorisation, stiffness that is worst on first movement and improves with gentle, continued motion is a primary keynote for Rhus toxicodendron.",
      },
    ],
  }),
  makeCaseStudy({
    id: "CAS-sleep-006",
    slug: "stress-insomnia-mental-wellness",
    title: "Stress-Triggered Insomnia & Emotional Tension Support",
    summary:
      "A 10-week de-identified case summary of sleep-onset difficulty and sighing tension following bereavement, supported with Ignatia Amara.",
    caseIntake:
      "A 42-year-old marketing manager experienced 5 months of difficulty falling asleep, frequent involuntary sighing, and a sensation of a lump in the throat after a family loss.",
    repertorization:
      "Emotional grief etiology, paradoxical sensitivity, and globus sensation aligned with Ignatia amara.",
    prescriptionAndFollowUp:
      "Ignatia amara 200C paired with sleep-hygiene counseling. Within 10 weeks, the patient reported calmer evenings, fewer nocturnal awakenings, and improved daytime focus.",
    tags: ["Case Study", "Mental Wellness", "Insomnia", "Ignatia"],
    relatedEntities: ["DIS-insomnia", "REM-ignatia-amara"],
    faqs: [
      {
        question: "Are homeopathic remedies habit-forming for sleep?",
        answer:
          "No. Constitutional remedies are non-sedating and non-habit-forming, aiming to support the body's stress-regulation response.",
      },
    ],
  }),
  makeCaseStudy({
    id: "CAS-pcos-007",
    slug: "pcos-cycle-regularity-pulsatilla",
    title: "Constitutional Support for Irregular Cycles & PCOS",
    summary:
      "A 24-week de-identified case record of delayed menstrual cycles, mild acne, and mood shifts managed with Pulsatilla and lifestyle tracking.",
    caseIntake:
      "A 25-year-old postgraduate student presented with 45–60 day menstrual cycles, premenstrual mood sensitivity, and thirstlessness. Ultrasound and hormonal labs were reviewed at intake.",
    repertorization:
      "Delayed, changeable cycle pattern, preference for open fresh air, mild disposition, and absence of thirst matched Pulsatilla nigricans.",
    prescriptionAndFollowUp:
      "Pulsatilla 200C alongside protein-balanced nutrition and sleep consistency. Over 24 weeks, the patient recorded progressively more regular 32–36 day cycles and calmer premenstrual weeks.",
    tags: ["Case Study", "Women's Health", "PCOS", "Pulsatilla"],
    relatedEntities: ["DIS-pcos", "REM-pulsatilla"],
    faqs: [
      {
        question: "How long are PCOS cases typically followed?",
        answer:
          "Hormonal rhythm cases are usually tracked across 3 to 6 menstrual cycles so patterns can be evaluated objectively.",
      },
    ],
  }),
  makeCaseStudy({
    id: "CAS-pediatric-008",
    slug: "pediatric-recurrent-tonsillitis-care",
    title: "Pediatric Recurrent Throat Sensitivity & Immunity Care",
    summary:
      "A 16-week de-identified pediatric record documenting reduced frequency of seasonal throat flare-ups with constitutional Baryta Carbonica.",
    caseIntake:
      "A 7-year-old boy was brought by his parents for recurrent throat soreness and swollen tonsils every 4–6 weeks, especially after cold drinks or weather shifts.",
    repertorization:
      "Marked tendency to tonsillar enlargement after minor chill, shyness with strangers, and slow recovery from colds mapped to Baryta carbonica.",
    prescriptionAndFollowUp:
      "Baryta carbonica 200C in gentle monthly reviews. Over 16 weeks, parents reported fewer school absences and milder, shorter seasonal throat episodes.",
    tags: ["Case Study", "Pediatrics", "Tonsillitis", "Baryta Carbonica"],
    relatedEntities: ["DIS-tonsillitis", "REM-baryta-carbonica"],
    faqs: [
      {
        question: "How are remedies administered to young children?",
        answer:
          "Homeopathic globules dissolve easily on the tongue without bitter taste, making them simple and stress-free for children.",
      },
    ],
  }),
];
