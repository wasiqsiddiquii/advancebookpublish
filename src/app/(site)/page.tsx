import type { Metadata } from "next";
import { getContent, siteUrl } from "@/lib/content";
import { Hero, BrandMarquee, ServicesGrid, WhyGrid, Process, AuthorsShowcase, PortfolioPreview, Testimonials, CtaBand, SectionHead } from "@/components/site/Sections";
import { Stats, FaqList } from "@/components/site/Interactive";
import FlowDiagram from "@/components/site/FlowDiagram";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  const p = seo.pages.home || { title: "", description: "" };
  return {
    title: p.title ? { absolute: p.title } : { absolute: seo.defaultTitle },
    description: p.description || seo.description,
    alternates: { canonical: "/" },
  };
}

export default async function Home() {
  const c = await getContent();
  const h = c.home;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: c.settings.siteName,
    url: siteUrl(),
    logo: siteUrl() + c.settings.logo,
    email: c.contact.emails[0],
    telephone: c.contact.phones[0],
    address: { "@type": "PostalAddress", streetAddress: "418 Broadway", addressLocality: "Albany", addressRegion: "NY", postalCode: "12207", addressCountry: "US" },
    sameAs: c.settings.socials.map((s) => s.url).filter(Boolean),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.filter((f) => f.published).map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Hero c={c} />
      <BrandMarquee brands={c.brands} heading={h.brandsHeading} />
      <ServicesGrid services={c.services} heading={h.servicesHeading} />
      {h.flow?.enabled && (
        <section className="section relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="grid-bg absolute inset-0 opacity-70" />
            <div className="absolute left-1/2 top-1/2 h-[28rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.10] blur-[120px]" />
          </div>
          <div className="container-x relative">
            <SectionHead eyebrow={h.flow.eyebrow} title={h.flow.title} text={h.flow.text} />
            <FlowDiagram inputs={h.flow.inputs} outputs={h.flow.outputs} label={h.flow.hubLabel} sub={h.flow.hubSub} emblem={c.settings.favicon} />
          </div>
        </section>
      )}
      <Stats stats={h.stats} title={h.statsHeading.title} text={h.statsHeading.text} />
      <WhyGrid why={h.why} />
      <Process eyebrow={h.process.eyebrow} title={h.process.title} steps={h.process.steps} />
      <AuthorsShowcase authors={c.authors} heading={h.authorsHeading} limit={3} />
      <PortfolioPreview items={c.portfolio} heading={h.portfolioHeading} />
      <Testimonials items={c.testimonials} heading={h.testimonialsHeading} brand={c.settings.siteName} />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <SectionHead eyebrow={h.faqHeading.eyebrow} title={h.faqHeading.title} text={h.faqHeading.text} center={false} />
            <Link href="/contact-us" className="btn-ghost -mt-4">
              <MessageCircle className="h-4 w-4" /> Ask a question
            </Link>
          </div>
          <FaqList faqs={c.faqs} />
        </div>
      </section>
      <CtaBand cta={h.cta} phone={c.contact.phones[0]} />
    </>
  );
}
