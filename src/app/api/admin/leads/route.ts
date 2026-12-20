import { NextResponse } from "next/server";
import { getLeads, saveLeads } from "@/lib/content";

export async function GET() {
  return NextResponse.json({ leads: await getLeads() });
}

export async function PATCH(req: Request) {
  const { id, read, all } = await req.json().catch(() => ({}));
  const leads = await getLeads();
  for (const l of leads) if (all || l.id === id) l.read = read ?? true;
  await saveLeads(leads);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const { id } = await req.json().catch(() => ({}));
  const leads = (await getLeads()).filter((l) => l.id !== id);
  await saveLeads(leads);
  return NextResponse.json({ ok: true });
}
