import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminDb } from "@/lib/firebaseAdmin";

const ipLimiter = new Map<string, number[]>();
const WINDOW_MS = 60 * 1000;
const MAX_REQ = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipLimiter.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQ) return true;
  recent.push(now);
  ipLimiter.set(ip, recent);
  return false;
}

const GuideLeadSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  name: z.string().trim().max(100).optional(),
  topic: z.string().trim().max(120).optional(),
});

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { success: false, message: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = GuideLeadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message || "Invalid email.",
        },
        { status: 400 }
      );
    }

    const record = {
      email: parsed.data.email.toLowerCase(),
      name: parsed.data.name || "",
      topic: parsed.data.topic || "consultation-preparation-guide",
      source: "homeo.healthcare",
      createdAt: new Date().toISOString(),
    };

    try {
      const db = getAdminDb();
      await db.collection("guide_leads").add(record);
    } catch (dbErr) {
      console.warn("Firestore unavailable for guide_leads; continuing:", dbErr);
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to process request." },
      { status: 400 }
    );
  }
}
