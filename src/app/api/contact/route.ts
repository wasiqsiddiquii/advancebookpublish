import { NextResponse } from "next/server";
import { addLead, getContent } from "@/lib/content";

const recent = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  if (hits.length >= 10) return NextResponse.json({ error: "Too many submissions. Please try later." }, { status: 429 });
  recent.set(ip, [...hits, now]);

  const b = await req.json().catch(() => ({}));
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  const name = String(b.name || "").trim().slice(0, 120);
  const email = String(b.email || "").trim().slice(0, 160);
  const message = String(b.message || "").trim().slice(0, 5000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: "Please enter your name and a valid email." }, { status: 400 });
  }
  const lead = await addLead({
    name,
    email,
    phone: String(b.phone || "").slice(0, 40),
    service: String(b.service || "").slice(0, 80),
    message,
    source: String(b.source || "Contact form").slice(0, 60),
  });

  // Optional email notification through Resend (https://resend.com)
  if (process.env.RESEND_API_KEY) {
    const c = await getContent();
    const to = process.env.LEADS_NOTIFY_EMAIL || c.contact.emails[0];
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "Website <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `New lead: ${name} (${lead.service || "General"})`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${lead.phone}\nService: ${lead.service}\nSource: ${lead.source}\n\n${message}`,
      }),
    }).catch(() => {});
  }
  return NextResponse.json({ ok: true });
}
