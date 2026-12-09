import type { Metadata } from "next";
import { JsonLd, DR_NARAYAN_SCHEMA } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Dr. Narayan Jethwani (MD Hom) — Pune & Online Homeopath",
  description:
    "Learn about Dr. Narayan Jethwani's 20+ years of clinical experience, credentials, and dedication to evidence-based constitutional homeopathic medicine.",
  alternates: {
    canonical: "https://homeo.healthcare/dr-narayan-jethwani",
  },
};

export default function DrNarayanJethwaniLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={DR_NARAYAN_SCHEMA} />
      {children}
    </>
  );
}
