import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { PageHero, CtaBand, BrandMarquee } from "@/components/site/Sections";
import { PortfolioGrid } from "@/components/site/Interactive";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  const p = seo.pages.portfolio;
  return { title: p?.title || "Our Portfolio", description: p?.description, alternates: { canonical: "/portfolio" } };
}

export default async function Portfolio() {
  const c = await getContent();
  const n = c.portfolio.filter((p) => p.published).length;
  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title="Author Brands We've *Brought to Life*"
        subtitle="Beautiful, high-converting author websites and book launches — designed, built and published by Advance Book Publish."
        crumbs={[{ label: "Portfolio" }]}
      >
        <div className="flex flex-wrap justify-center gap-8 text-center">
          {[
            [String(n), "Live author sites"],
            ["100%", "Mobile responsive"],
            ["SEO", "Optimised & fast"],
          ].map(([v, l]) => (
            <div key={l}>
              <div className="font-display text-3xl font-bold text-fg">{v}</div>
              <div className="text-sm text-muted">{l}</div>
            </div>
          ))}
        </div>
      </PageHero>
      <section className="section !pt-4">
        <div className="container-x">
          <PortfolioGrid items={c.portfolio} />
        </div>
      </section>
      <BrandMarquee brands={c.brands} heading={c.home.brandsHeading} />
      <CtaBand cta={{ ...c.home.cta, title: "Want a website like these for your book?", button: "Start My Author Website" }} phone={c.contact.phones[0]} />
    </>
  );
}
