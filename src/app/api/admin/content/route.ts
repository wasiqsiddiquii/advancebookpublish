import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getContentFresh, saveSection, resetSection } from "@/lib/content";
import { storageMode } from "@/lib/store";
import type { Content } from "@/lib/types";

const KEYS: (keyof Content)[] = [
  "settings", "nav", "contact", "seo", "home", "services", "authors", "portfolio",
  "testimonials", "faqs", "brands", "sampleBooks", "about", "legal", "chatbot",
];

export async function GET() {
  return NextResponse.json({ content: await getContentFresh(), storageMode, vercel: !!process.env.VERCEL });
}

export async function PUT(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || !KEYS.includes(body.section)) return NextResponse.json({ error: "Invalid section" }, { status: 400 });
  try {
    if (body.reset) await resetSection(body.section);
    else await saveSection(body.section, body.data);
  } catch (e) {
    const msg = (e as Error).message || "Save failed";
    return NextResponse.json(
      { error: process.env.VERCEL && storageMode === "file" ? "Vercel's filesystem is read-only. Add Upstash Redis env vars (see README) to enable saving." : msg },
      { status: 500 }
    );
  }
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, content: await getContentFresh() });
}
