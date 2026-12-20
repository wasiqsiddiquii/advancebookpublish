import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getContent } from "@/lib/content";
import { PageHero, CtaBand, Testimonials } from "@/components/site/Sections";
import SiteCard from "@/components/site/SiteCard";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  const p = seo.pages["our-premium-author"];
  return { title: p?.title || "Our Premium Authors", description: p?.description, alternates: { canonical: "/our-premium-author" } };
}

export default async function PremiumAuthors() {
  const c = await getContent();
  const list = c.authors.filter((a) => a.published);
  return (
    <>
      <PageHero
        eyebrow="Premium Authors"
        title="Our *Premium Authors*"
        subtitle="Meet the authors who trusted Advance Book Publish with their books, launches and author websites. Click any card to visit their live website."
        crumbs={[{ label: "Our Premium Authors" }]}
      />
      <section className="section !pt-4">
        <div className="container-x">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {list.map((a, i) => (
              <SiteCard key={a.id} index={i} name={a.name} subtitle={a.tagline} description={a.description} url={a.url} image={a.image} tag={a.book ? `📖 ${a.book}` : undefined} />
            ))}
          </div>
          <div className="reveal mt-14 flex flex-col items-center gap-4 text-center">
            <p className="text-lg text-fg-2">Want your book and author website featured here?</p>
            <Link href="/contact-us" className="btn-primary">
              Become a Premium Author <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <Testimonials items={c.testimonials} heading={c.home.testimonialsHeading} brand={c.settings.siteName} />
      <CtaBand cta={c.home.cta} phone={c.contact.phones[0]} />
    </>
  );
}
