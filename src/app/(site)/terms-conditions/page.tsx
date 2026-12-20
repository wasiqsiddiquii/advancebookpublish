import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { PageHero } from "@/components/site/Sections";
import Markdown from "@/components/site/Markdown";

export async function generateMetadata(): Promise<Metadata> {
  const { seo, legal } = await getContent();
  const p = seo.pages["terms-conditions"];
  return { title: p?.title || legal.terms.title, description: p?.description, alternates: { canonical: "/terms-conditions" } };
}

export default async function LegalPage() {
  const { legal } = await getContent();
  const page = legal.terms;
  return (
    <>
      <PageHero eyebrow="Legal" title={page.title} subtitle={page.updated ? `Last updated: ${page.updated}` : undefined} crumbs={[{ label: page.title }]} />
      <section className="pb-24">
        <div className="container-x max-w-4xl">
          <div className="card p-7 md:p-12">
            <Markdown md={page.body} />
          </div>
        </div>
      </section>
    </>
  );
}
