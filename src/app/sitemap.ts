import type { MetadataRoute } from "next";
export const dynamic = "force-dynamic";
import { getContent, siteUrl } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await getContent();
  const base = siteUrl();
  const now = new Date();
  const fixed = ["", "/about", "/our-premium-author", "/sample-books", "/portfolio", "/contact-us", "/privacy-policy", "/terms-conditions"];
  return [
    ...fixed.map((p) => ({ url: base + p, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...c.services.filter((s) => s.published).map((s) => ({ url: `${base}/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
}
