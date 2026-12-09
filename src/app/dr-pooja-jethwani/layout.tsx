import type { Metadata } from "next";
import { JsonLd, DR_POOJA_SCHEMA } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Dr. Pooja Jethwani (BHMS) — Women & Child Homeopath",
  description:
    "Learn about Dr. Pooja Jethwani (BHMS, PGDEMS), specializing in homeopathic care for hormonal imbalances, PCOS, pediatric health, and skin concerns.",
  alternates: {
    canonical: "https://homeo.healthcare/dr-pooja-jethwani",
  },
};

export default function DrPoojaJethwaniLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={DR_POOJA_SCHEMA} />
      {children}
    </>
  );
}
