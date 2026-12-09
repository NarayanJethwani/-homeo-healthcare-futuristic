import { KnowledgeEntity, LocalizedString } from "../../types";

const toLocalized = (en: string): LocalizedString => ({
  en,
  hi: en,
  gu: en,
  mr: en,
  es: en,
  ar: en,
});

function makeResearchSummary(input: {
  id: string;
  slug: string;
  title: string;
  summary: string;
  studyDesign: string;
  keyFindings: string;
  evidenceLevel: "Level-A" | "Level-B" | "Level-C" | "Clinical-Experience";
  tags: string[];
  relatedEntities: string[];
  faqs: { question: string; answer: string }[];
}): KnowledgeEntity {
  return {
    id: input.id,
    slug: input.slug,
    entityType: "research",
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
      studyDesign: { en: input.studyDesign },
      keyFindings: { en: input.keyFindings },
      references: ["CIT-0001", "CIT-0017", "CIT-0022"],
      relatedEntities: input.relatedEntities,
      faqs: input.faqs,
    },
    author: { name: "Dr. Narayan Jethwani", credentials: "MD (Hom)" },
    reviewer: {
      name: "Dr. Narayan Jethwani",
      credentials: "MD (Hom)",
      specialty: "Clinical Research & Evidence Synthesis",
      institution: "Homeo Healthcare Clinic",
    },
    evidenceLevel: input.evidenceLevel,
    tags: input.tags,
    canonicalUrl: `https://homeo.healthcare/knowledge/research/${input.slug}`,
    readingTimeMinutes: 5,
    audience: "practitioner",
    license: "CC BY-NC-ND 4.0",
    changeLog: ["1.0.0: Literature synthesis added to Research Library"],
  };
}

export const ADDITIONAL_RESEARCH: KnowledgeEntity[] = [
  makeResearchSummary({
    id: "RES-migraine-002",
    slug: "migraine-observational-outcomes",
    title: "Individualized Homeopathy in Migraine Frequency & Severity",
    summary:
      "Literature review of observational cohorts and pragmatic trials evaluating constitutional homeopathic care for episodic and chronic migraine.",
    studyDesign:
      "Published prospective observational cohorts and pragmatic outpatient studies tracking monthly headache days, pain intensity (VAS), and rescue analgesic use over 6–12 months.",
    keyFindings:
      "Published observational cohorts report clinically meaningful reductions in monthly migraine frequency and headache intensity scores over 6 months of individualized care. Limitations include lack of uniform blinding in observational arms; randomized controlled trials remain mixed.",
    evidenceLevel: "Level-B",
    tags: ["Research", "Migraine", "Neurology", "Observational"],
    relatedEntities: ["DIS-migraine", "REM-belladonna", "REM-natrum-muriaticum"],
    faqs: [
      {
        question: "What are the main limitations of migraine homeopathy studies?",
        answer:
          "Many long-term studies are observational without placebo controls, so expectancy effects and concurrent lifestyle changes can contribute to outcomes.",
      },
    ],
  }),
  makeResearchSummary({
    id: "RES-eczema-003",
    slug: "atopic-eczema-clinical-evidence",
    title: "Long-Term Quality of Life in Atopic Eczema Under Homeopathic Care",
    summary:
      "Evidence synthesis of prospective clinical studies assessing itch severity, flare frequency, and dermatology quality-of-life indices in atopic dermatitis.",
    studyDesign:
      "Prospective comparative and observational dermatology cohorts (6 to 24 months) using validated SCORAD and DLQI (Dermatology Life Quality Index) outcome scales.",
    keyFindings:
      "Longitudinal observational studies show sustained improvements in SCORAD and DLQI scores among patients receiving individualized constitutional prescriptions alongside standard emollient care. Limitations include non-randomized patient self-selection in comparative cohorts.",
    evidenceLevel: "Level-B",
    tags: ["Research", "Eczema", "Dermatology", "SCORAD"],
    relatedEntities: ["DIS-eczema", "REM-sulphur", "REM-graphites"],
    faqs: [
      {
        question: "Were standard skin moisturizers allowed in these studies?",
        answer:
          "Yes, emollients and standard barrier care were maintained alongside individualized homeopathic prescriptions.",
      },
    ],
  }),
  makeResearchSummary({
    id: "RES-ibs-004",
    slug: "ibs-symptom-severity-evidence",
    title: "Pragmatic Trials of Individualized Homeopathy in Irritable Bowel Syndrome",
    summary:
      "Summary of randomized pragmatic trials and clinical audits measuring IBS Symptom Severity Scores (IBS-SSS) under individualized homeopathic management.",
    studyDesign:
      "Three-arm pragmatic randomized trial and outpatient cohort evaluations comparing usual care alone versus usual care plus individualized homeopathy over 26 weeks.",
    keyFindings:
      "Pragmatic trial data suggest statistically significant improvements in IBS-SSS when individualized homeopathy is added to standard dietary and medical care. Limitations include modest sample sizes and inability to blind the full consultation experience.",
    evidenceLevel: "Level-B",
    tags: ["Research", "IBS", "Gastroenterology", "Pragmatic Trial"],
    relatedEntities: ["DIS-ibs", "REM-lycopodium", "REM-nux-vomica"],
    faqs: [
      {
        question: "What does a pragmatic trial measure?",
        answer:
          "Pragmatic trials evaluate how an intervention performs in real-world clinical practice alongside usual care, rather than in isolated laboratory conditions.",
      },
    ],
  }),
  makeResearchSummary({
    id: "RES-asthma-005",
    slug: "respiratory-allergy-asthma-evidence",
    title: "Adjunctive Homeopathic Care in Allergic Rhinitis & Mild Asthma",
    summary:
      "Review of clinical trials examining nasal symptom scores, peak flow stability, and quality-of-life outcomes in respiratory allergies.",
    studyDesign:
      "Randomized double-blind trials (for allergic rhinitis) and prospective observational cohorts (for adjunctive asthma care) over 3–12 months.",
    keyFindings:
      "Several controlled trials in seasonal and perennial allergic rhinitis show modest improvements in nasal symptom scores over placebo, while observational asthma cohorts note improved quality-of-life scores when used strictly as an adjunct to prescribed inhalers. Larger multi-center trials are still needed.",
    evidenceLevel: "Level-B",
    tags: ["Research", "Asthma", "Allergic Rhinitis", "Respiratory"],
    relatedEntities: ["DIS-asthma", "DIS-allergic-rhinitis", "REM-arsenicum-album"],
    faqs: [
      {
        question: "Can homeopathy replace asthma rescue or preventer inhalers?",
        answer:
          "No. Prescribed inhalers and emergency bronchodilators must always be continued as directed by your pulmonologist or physician.",
      },
    ],
  }),
  makeResearchSummary({
    id: "RES-pcos-006",
    slug: "pcos-hormonal-observational-evidence",
    title: "Observational Outcomes in Polycystic Ovary Syndrome (PCOS)",
    summary:
      "Summary of clinical case series and observational studies tracking menstrual regularity, ultrasound morphology, and metabolic wellness in PCOS.",
    studyDesign:
      "Open-label observational studies and clinical case series (6–12 months) combining individualized constitutional remedies with nutrition and exercise counseling.",
    keyFindings:
      "Published open-label cohorts report improved menstrual cycle regularity and symptom comfort scores over 6–12 months. Key limitations are the absence of large-scale randomized controlled trials and the confounding benefit of concurrent lifestyle modification.",
    evidenceLevel: "Level-C",
    tags: ["Research", "PCOS", "Women's Health", "Endocrinology"],
    relatedEntities: ["DIS-pcos", "REM-pulsatilla", "REM-sepia"],
    faqs: [
      {
        question: "Why is lifestyle counseling paired with PCOS research?",
        answer:
          "Insulin sensitivity, sleep, and body composition strongly influence ovulatory cycles, making nutrition and activity essential alongside any medical care.",
      },
    ],
  }),
  makeResearchSummary({
    id: "RES-ra-007",
    slug: "rheumatoid-arthritis-adjunctive-evidence",
    title: "Adjunctive Homeopathy in Rheumatoid Arthritis Symptom Burden",
    summary:
      "Evaluation of clinical trials studying pain scores, morning stiffness, and patient global assessment when homeopathy is added to rheumatology care.",
    studyDesign:
      "Randomized double-blind adjunctive trials and observational rheumatology cohorts where patients maintained baseline DMARDs or anti-inflammatory regimens.",
    keyFindings:
      "Evidence suggests that the comprehensive consultation process and adjunctive individualized prescribing can improve patient-reported joint comfort and morning stiffness scores, though trials show mixed effects on inflammatory blood markers (ESR/CRP). Never a substitute for DMARD therapy.",
    evidenceLevel: "Level-B",
    tags: ["Research", "Rheumatoid Arthritis", "Autoimmune", "Joint Care"],
    relatedEntities: ["DIS-rheumatoid-arthritis", "REM-rhus-toxicodendron"],
    faqs: [
      {
        question: "Should DMARDs be stopped during homeopathic care?",
        answer:
          "No. Disease-modifying antirheumatic drugs protect joints from structural damage and should only be adjusted by your rheumatologist.",
      },
    ],
  }),
];
