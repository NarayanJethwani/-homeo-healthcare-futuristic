import { headers } from "next/headers";
import StorePlannerClassicPage from "@/app/store-planner-classic/page";
import CarePlans from "./CarePlans";

async function isPublicStoreHost() {
  const host = (await headers()).get("host")?.toLowerCase().split(":")[0];
  // Other domains can serve this same repository. Keep their existing planner.
  return host === "www.homeo.healthcare" || host === "homeo.healthcare"
    || host === "localhost" || host === "127.0.0.1"
    || host === "homeo-healthcare-futuristic.vercel.app"
    || (process.env.VERCEL_ENV === "preview" && host === process.env.VERCEL_URL
      && process.env.VERCEL_URL?.startsWith("homeo-healthcare-futuristic-"));
}

export async function generateMetadata() {
  if (!(await isPublicStoreHost())) return {};
  return { description: "Compare fees for recent and ongoing homeopathic care in Baner, Pune or online. Ask Dr Narayan Jethwani about appointments on WhatsApp." };
}

export default async function StorePage() {
  return (await isPublicStoreHost()) ? <CarePlans /> : <StorePlannerClassicPage />;
}
