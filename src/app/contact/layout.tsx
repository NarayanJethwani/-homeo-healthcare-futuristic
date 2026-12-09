import type { Metadata } from "next";
import { JsonLd, LOCAL_BUSINESS_CLINICS_SCHEMA } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact & Pune Clinics — Baner OPD | Homeo Healthcare",
  description:
    "Visit Homeo Healthcare clinics in Baner, Pune or book an online homeopathy consultation with Dr. Narayan Jethwani. View OPD hours and WhatsApp contact.",
  alternates: {
    canonical: "https://homeo.healthcare/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={LOCAL_BUSINESS_CLINICS_SCHEMA} />
      {children}
    </>
  );
}
