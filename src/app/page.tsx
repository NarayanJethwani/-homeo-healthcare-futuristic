import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Hero from "@/components/Hero";
import Conditions from "@/components/Conditions";
import TheExperience from "@/components/TheExperience";
import DoctorProfile from "@/components/DoctorProfile";
import BookingSection from "@/components/BookingSection";
import PatientCareGuide from "@/components/PatientCareGuide";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqAccordionSection from "@/components/FaqAccordionSection";
import ConsultationGuideCapture from "@/components/ConsultationGuideCapture";
import { JsonLd, MEDICAL_ORGANIZATION_SCHEMA, HOMEPAGE_FAQS } from "@/components/JsonLd";

export default async function Home() {
  const headersList = await headers();
  const host = headersList.get("host") || "";
  
  if (host.includes("portal.homeo.healthcare")) {
    redirect("/admin");
  }

  const homepageFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOMEPAGE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={[MEDICAL_ORGANIZATION_SCHEMA, homepageFaqSchema]} />
      {/* Section 1: Hero */}
      <Hero />

      {/* Patient-first care pathway and safety boundary */}
      <PatientCareGuide />

      {/* Section 2: Conditions Grid */}
      <Conditions />

      {/* Section 3: The Healing Experience Timeline */}
      <TheExperience />

      {/* Section 4: Doctor Profile */}
      <DoctorProfile />

      {/* Section 4b: Patient Stories & Google Reviews */}
      <TestimonialsSection />

      {/* Section 4c: Frequently Asked Questions */}
      <FaqAccordionSection />

      {/* Section 4d: Free Consultation Preparation Guide */}
      <ConsultationGuideCapture />

      {/* Section 5: Consultation Scheduling */}
      <BookingSection />
    </>
  );
}
