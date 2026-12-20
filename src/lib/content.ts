import "server-only";
import { cache } from "react";
import { defaultContent } from "./defaults";
import { readJSON, writeJSON } from "./store";
import type { Content, Lead } from "./types";

function isObj(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v);
}

/** Deep-merge saved content over defaults so newly added fields always exist. Arrays are replaced. */
function merge<T>(base: T, over: unknown): T {
  if (!isObj(base) || !isObj(over)) return (over === undefined ? base : (over as T));
  const out: Record<string, unknown> = { ...base };
  for (const k of Object.keys(over)) {
    const b = (base as Record<string, unknown>)[k];
    const o = over[k];
    out[k] = isObj(b) && isObj(o) ? merge(b, o) : o === undefined ? b : o;
  }
  return out as T;
}

export const getContent = cache(async (): Promise<Content> => {
  const saved = await readJSON<Partial<Content>>("content");
  return merge(defaultContent, saved || {});
});

export async function getContentFresh(): Promise<Content> {
  const saved = await readJSON<Partial<Content>>("content");
  return merge(defaultContent, saved || {});
}

export async function saveSection<K extends keyof Content>(key: K, value: Content[K]) {
  const saved = (await readJSON<Partial<Content>>("content")) || {};
  saved[key] = value;
  await writeJSON("content", saved);
}

export async function resetSection<K extends keyof Content>(key: K) {
  const saved = (await readJSON<Partial<Content>>("content")) || {};
  delete saved[key];
  await writeJSON("content", saved);
}

export async function getLeads(): Promise<Lead[]> {
  return (await readJSON<Lead[]>("leads")) || [];
}

export async function saveLeads(leads: Lead[]) {
  await writeJSON("leads", leads.slice(0, 2000));
}

export async function addLead(lead: Omit<Lead, "id" | "createdAt" | "read">) {
  const leads = await getLeads();
  const full: Lead = { ...lead, id: crypto.randomUUID(), createdAt: new Date().toISOString(), read: false };
  leads.unshift(full);
  await saveLeads(leads);
  return full;
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}
