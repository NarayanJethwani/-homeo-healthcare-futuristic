import React from "react";

interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const MEDICAL_ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: "Homeo Healthcare",
  alternateName: "Ramkrishna Homeopathic Consultancy",
  url: "https://homeo.healthcare",
  logo: "https://homeo.healthcare/icon.png",
  telephone: "+91-8446056789",
  medicalSpecialty: "Homeopathy",
  founder: {
    "@type": "Person",
    name: "Dr. Narayan Jethwani",
  },
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Office 404, 4th Floor, Pyramid Axis, Baner Road, Behind Croma Showroom, Veerbhadra Nagar",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411045",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Shop No. 2, Seema Park, Baner Road, Opp. Savata Mali Temple, Near Sattva Hotel",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411069",
      addressCountry: "IN",
    },
  ],
};

export const LOCAL_BUSINESS_CLINICS_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness"],
    name: "Homeo Healthcare — Pyramid Axis",
    url: "https://homeo.healthcare/contact",
    telephone: "+91-8446056789",
    medicalSpecialty: "Homeopathy",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Office 404, 4th Floor, Pyramid Axis, Baner Road, Behind Croma Showroom, Veerbhadra Nagar",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411045",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "12:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "17:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "12:00",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness"],
    name: "Ramkrishna Homeopathic Consultancy",
    url: "https://homeo.healthcare/contact",
    telephone: "+91-8446056789",
    medicalSpecialty: "Homeopathy",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop No. 2, Seema Park, Baner Road, Opp. Savata Mali Temple, Near Sattva Hotel",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411069",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "12:00",
        closes: "14:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "19:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "12:00",
        closes: "14:00",
      },
    ],
  },
];

export const DR_NARAYAN_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: "Dr. Narayan Jethwani",
  honorificSuffix: "MD (Hom.), BHMS",
  url: "https://homeo.healthcare/dr-narayan-jethwani",
  telephone: "+91-8446056789",
  medicalSpecialty: [
    "Homeopathy",
    "Dermatology",
    "Gastroenterology",
    "Endocrinology",
    "Rheumatology",
  ],
  worksFor: {
    "@type": "MedicalOrganization",
    name: "Homeo Healthcare",
    url: "https://homeo.healthcare",
  },
};

export const HOMEPAGE_FAQS = [
  {
    question: "Can I take homeopathy alongside my current medicines?",
    answer:
      "Yes. Homeopathic remedies are generally prescribed alongside conventional medications without pharmacological interaction. We never advise stopping or altering prescribed allopathic medicines (such as thyroid, blood pressure, or diabetes drugs) without consulting your prescribing clinician.",
  },
  {
    question: "How long before I see results?",
    answer:
      "Response timelines vary by condition duration and individual health status. Acute concerns often show changes within days to a couple of weeks, whereas long-standing chronic conditions are typically evaluated over structured 4-to-12-week follow-up cycles.",
  },
  {
    question: "Do you treat children?",
    answer:
      "Yes. Both Dr. Narayan Jethwani and Dr. Pooja Jethwani consult with infants, children, and adolescents for recurrent respiratory allergies, skin sensitivities, digestive concerns, and general immunity support using gentle, palatable remedies.",
  },
  {
    question: "Is online consultation as effective as in-person?",
    answer:
      "For most chronic constitutional evaluations, a detailed video consultation is equally thorough because remedy selection depends on your complete symptom pattern, triggers, and medical reports. When a physical examination or local diagnostic test is needed, your physician will advise you clearly.",
  },
  {
    question: "What is included in the consultation fee?",
    answer:
      "Your consultation fee covers comprehensive case taking, clinical review of prior lab reports, individualized constitutional prescription, structured follow-up guidance, and routine prescribed homeopathic medicines. Any courier charges for outstation delivery are confirmed transparently beforehand.",
  },
  {
    question: "How are remedies delivered?",
    answer:
      "In-clinic patients receive dispensed remedies directly at our Baner, Pune centres. For online consultations across India and eligible international destinations, remedies are dispatched via tracked courier after doctor review and address confirmation.",
  },
];

export const DR_POOJA_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: "Dr. Pooja Jethwani",
  honorificSuffix: "BHMS, PGDEMS",
  url: "https://homeo.healthcare/dr-pooja-jethwani",
  telephone: "+91-8956595021",
  medicalSpecialty: [
    "Homeopathy",
    "Pediatrics",
    "Gynecology",
    "Dermatology",
  ],
  worksFor: {
    "@type": "MedicalOrganization",
    name: "Homeo Healthcare",
    url: "https://homeo.healthcare",
  },
};
