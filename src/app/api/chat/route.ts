import { NextResponse } from "next/server";
import { addLead, getContent } from "@/lib/content";
import { localReply, systemPrompt } from "@/lib/chat-brain";

type Msg = { role: "user" | "assistant"; content: string };

const rate = new Map<string, number[]>();

async function anthropic(system: string, messages: Msg[]) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5", max_tokens: 400, system, messages }),
  });
  if (!res.ok) throw new Error("anthropic " + res.status);
  const j = await res.json();
  return (j.content?.[0]?.text as string) || "";
}

async function openai(system: string, messages: Msg[]) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      max_tokens: 400,
      messages: [{ role: "system", content: system }, ...messages],
    }),
  });
  if (!res.ok) throw new Error("openai " + res.status);
  const j = await res.json();
  return (j.choices?.[0]?.message?.content as string) || "";
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const now = Date.now();
  const hits = (rate.get(ip) || []).filter((t) => now - t < 60_000);
  if (hits.length > 20) return NextResponse.json({ reply: "You're sending messages quickly — please wait a moment. 🙂" });
  rate.set(ip, [...hits, now]);

  const c = await getContent();
  if (!c.chatbot.enabled) return NextResponse.json({ reply: "Chat is currently offline." });

  const body = await req.json().catch(() => ({}));
  const messages: Msg[] = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m: Msg) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-10)
    .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, 1500) }));
  while (messages.length && messages[0].role !== "user") messages.shift();
  const last = messages[messages.length - 1];
  if (!last || last.role !== "user") return NextResponse.json({ reply: c.chatbot.greetings[0] || "Hello!" });

  // Lead capture: if the visitor shares an email, save it as a lead.
  const emailMatch = last.content.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
  if (emailMatch) {
    const transcript = messages.map((m) => `${m.role === "user" ? "Visitor" : "Bot"}: ${m.content}`).join("\n");
    const phone = last.content.match(/\+?\d[\d\s().-]{7,}\d/)?.[0] || "";
    const name = last.content.match(/(?:my name is|i am|i'm|this is)\s+([a-z][a-z .'-]{1,40})/i)?.[1]?.trim() || "Chat visitor";
    addLead({ name, email: emailMatch[0], phone, service: "", message: transcript.slice(-3000), source: "AI Chatbot" }).catch(() => {});
  }

  let reply = "";
  try {
    if (process.env.ANTHROPIC_API_KEY) reply = await anthropic(systemPrompt(c), messages);
    else if (process.env.OPENAI_API_KEY) reply = await openai(systemPrompt(c), messages);
  } catch {
    reply = "";
  }
  if (!reply) reply = localReply(last.content, c);
  return NextResponse.json({ reply });
}
