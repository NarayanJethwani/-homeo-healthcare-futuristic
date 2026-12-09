import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Homeopathy for Skin, Gut & Thyroid | Homeo Healthcare",
  description: "Explore clinical pathways, root-cause mapping, and recovery timelines for skin, digestive, respiratory, autoimmune, and thyroid conditions.",
  alternates: {
    canonical: "https://homeo.healthcare/services",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
