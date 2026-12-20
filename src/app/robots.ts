import type { MetadataRoute } from "next";
export const dynamic = "force-dynamic";
import { getContent, siteUrl } from "@/lib/content";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { seo } = await getContent();
  return {
    rules: seo.indexing ? [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
