import type { Metadata } from "next";
import { Target, Telescope } from "lucide-react";
import { getContent } from "@/lib/content";
import { PageHero, FeatureGrid, Process, CtaBand, SectionHead, Testimonials } from "@/components/site/Sections";
import { Stats } from "@/components/site/Interactive";
import Markdown from "@/components/site/Markdown";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  const p = seo.pages.about;
  return { title: p?.title || "About Us", description: p?.description, alternates: { canonical: "/about" } };
}

export default async function About() {
  const c = await getContent();
  const a = c.about;
  return (
    <>
      <PageHero eyebrow="About Us" title={a.title} subtitle={a.subtitle} crumbs={[{ label: "About Us" }]} />
      <section className="section !pt-4">
        <div className="container-x grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div className="reveal">
            <Markdown md={a.body} />
          </div>
          <div className="grid content-start gap-5">
            {[
              { I: Target, t: "Our Mission", d: a.mission },
              { I: Telescope, t: "Our Vision", d: a.vision },
            ].map(({ I, t, d }, i) => (
              <div key={t} className="card reveal p-7" style={{ ["--d" as string]: `${i * 100}ms` }}>
                <I className="h-9 w-9 text-emerald-400" />
                <h3 className="mt-4 font-display text-2xl font-semibold text-fg">{t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Stats stats={c.home.stats} title={c.home.statsHeading.title} text={c.home.statsHeading.text} />
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Our values" title="What we *stand for*" />
          <FeatureGrid items={a.values} />
        </div>
      </section>
      <Process eyebrow={c.home.process.eyebrow} title={c.home.process.title} steps={c.home.process.steps} />
      <Testimonials items={c.testimonials} heading={c.home.testimonialsHeading} brand={c.settings.siteName} />
      <CtaBand cta={c.home.cta} phone={c.contact.phones[0]} />
    </>
  );
}
