import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone } from "lucide-react";
import { getContent } from "@/lib/content";
import { PageHero, FeatureGrid, Process, Testimonials, CtaBand, SectionHead } from "@/components/site/Sections";
import { ContactForm, FaqList } from "@/components/site/Interactive";
import Icon from "@/components/Icon";

type Props = { params: Promise<{ slug: string }> };

async function find(slug: string) {
  const c = await getContent();
  const s = c.services.find((x) => x.slug === slug && x.published);
  return { c, s };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { s } = await find(slug);
  if (!s) return { title: "Page not found" };
  return {
    title: s.seoTitle || s.title,
    description: s.seoDescription || s.short,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { title: s.seoTitle || s.title, description: s.seoDescription || s.short, images: s.image ? [s.image] : undefined },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const { c, s } = await find(slug);
  if (!s) notFound();
  const parentNav = c.nav.find((n) => n.children?.some((ch) => ch.href === `/${s.slug}`));
  const subServices = s.slug === "fiction-writing" ? c.services.filter((x) => x.category === "fiction" && x.published) : [];
  const related = c.services.filter((x) => x.published && x.slug !== s.slug && x.category === s.category).slice(0, 3);
  const phone = c.contact.phones[0];
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.seoDescription || s.short,
    provider: { "@type": "Organization", name: c.settings.siteName },
    areaServed: "Worldwide",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        eyebrow={s.title}
        title={s.heroTitle || s.title}
        subtitle={s.heroSubtitle}
        crumbs={[...(parentNav ? [{ label: parentNav.label, href: parentNav.href }] : []), { label: s.title }]}
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="#quote" className="btn-primary">
            Get a Free Quote <ArrowRight className="h-4 w-4" />
          </Link>
          {phone && (
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="btn-ghost">
              <Phone className="h-4 w-4" /> {phone}
            </a>
          )}
        </div>
      </PageHero>

      <section className="section !pt-6" id="quote">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div className="reveal">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-[#03140a] shadow-[0_15px_40px_-12px_rgba(34,197,94,.8)]">
              <Icon name={s.icon} className="h-7 w-7" />
            </span>
            <h2 className="h-section mt-7 text-fg">
              Why authors choose our <span className="grad-text">{s.title.toLowerCase()}</span>
            </h2>
            <p className="mt-6 text-lg leading-[1.85] text-fg-2/90">{s.intro}</p>
            {s.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={s.image} alt={s.title} className="mt-8 w-full rounded-2xl border border-fg/10 object-cover" />
            )}
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {s.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 rounded-xl border border-fg/[0.07] bg-fg/[0.02] p-4 text-fg-2">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/15">
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="card reveal p-7 md:p-9 lg:sticky lg:top-28" style={{ ["--d" as string]: "120ms" }}>
            <h3 className="font-display text-2xl font-semibold text-fg">Get your free quote</h3>
            <p className="mb-6 mt-2 text-muted">Tell us about your project — we reply within 24 hours.</p>
            <ContactForm compact services={c.services.filter((x) => x.published)} source={`${s.title} page`} />
          </div>
        </div>
      </section>

      {subServices.length > 0 && (
        <section className="section !pt-0">
          <div className="container-x">
            <SectionHead eyebrow="Genres" title="Choose your *genre*" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {subServices.map((x, i) => (
                <Link key={x.slug} href={`/${x.slug}`} className="card card-hover spotlight reveal group p-7" style={{ ["--d" as string]: `${i * 80}ms` }}>
                  <Icon name={x.icon} className="h-10 w-10 text-emerald-400" />
                  <h3 className="mt-5 font-display text-xl font-semibold text-fg">{x.title}</h3>
                  <p className="mt-2 text-muted">{x.short}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm text-emerald-300">
                    Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section !pt-0">
        <div className="container-x">
          <SectionHead eyebrow="What's included" title={`Everything you get with *${s.title}*`} />
          <FeatureGrid items={s.features} />
        </div>
      </section>

      <Process eyebrow="Our process" title={`How our ${s.title.toLowerCase()} works`} steps={s.process} />

      <Testimonials items={c.testimonials} heading={c.home.testimonialsHeading} brand={c.settings.siteName} />

      {related.length > 0 && (
        <section className="section !pt-0">
          <div className="container-x">
            <SectionHead eyebrow="Explore more" title="Related *services*" />
            <div className="grid gap-5 md:grid-cols-3">
              {related.map((x) => (
                <Link key={x.slug} href={`/${x.slug}`} className="card card-hover reveal group flex items-center gap-5 p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <Icon name={x.icon} className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-lg font-semibold text-fg">{x.title}</span>
                    <span className="line-clamp-1 text-sm text-muted">{x.short}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 text-muted-2 transition group-hover:translate-x-1 group-hover:text-emerald-300" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section !pt-0">
        <div className="container-x max-w-4xl">
          <SectionHead eyebrow="FAQ" title="Questions? *Answered.*" />
          <FaqList faqs={c.faqs} />
        </div>
      </section>

      <CtaBand cta={c.home.cta} phone={phone} />
    </>
  );
}
