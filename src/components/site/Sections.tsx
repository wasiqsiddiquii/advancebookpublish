import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Star, Quote } from "lucide-react";
import type { Author, Brand, Content, Feature, PortfolioItem, Service, Step, Testimonial } from "@/lib/types";
import Icon from "@/components/Icon";
import BrandLogo from "./BrandLogo";
import HeroBook from "./HeroBook";
import SiteCard from "./SiteCard";
import ProcessTimeline from "./ProcessTimeline";

export function SectionHead({ eyebrow, title, text, center = true, children }: { eyebrow?: string; title: string; text?: string; center?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`reveal mb-12 flex flex-col gap-5 md:mb-16 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-3xl" : "max-w-2xl"}>
        {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
        <h2 className="h-section text-fg" dangerouslySetInnerHTML={{ __html: accent(title) }} />
        {text && <p className={`mt-5 text-lg leading-relaxed text-muted ${center ? "mx-auto max-w-2xl" : ""}`}>{text}</p>}
      </div>
      {children}
    </div>
  );
}

/** Wrap text between *asterisks* in a gradient span. */
function accent(t: string) {
  const esc = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.replace(/\*(.+?)\*/g, '<span class="grad-text">$1</span>');
}

/* ---------------- HERO ---------------- */
export function Hero({ c }: { c: Content }) {
  const h = c.home.hero;
  const words = h.title.split(" ");
  return (
    <section className="relative -mt-[78px] overflow-hidden pt-[78px]">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -left-40 top-10 h-[36rem] w-[36rem] rounded-full bg-emerald-500/[0.13] blur-[130px]" />
        <div className="absolute -right-20 top-40 h-[30rem] w-[30rem] rounded-full bg-teal-400/[0.10] blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-[40rem] rounded-full bg-indigo-500/[0.08] blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>
      <div className="container-x relative grid items-center gap-10 pb-16 pt-10 md:pt-16 lg:min-h-[calc(100vh-118px)] lg:grid-cols-[1.08fr_.92fr] lg:gap-6 lg:pb-24">
        <div>
          <span className="eyebrow word-in" style={{ animationDelay: "0ms" }}>
            {h.eyebrow}
          </span>
          <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight text-fg sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]">
            {words.map((w, i) => (
              <span key={i} className="word-in mr-[0.25em] inline-block" style={{ animationDelay: `${120 + i * 90}ms` }}>
                {w}
              </span>
            ))}
            <br className="hidden sm:block" />
            <span className="word-in inline-block grad-text" style={{ animationDelay: `${150 + words.length * 90}ms` }}>
              {h.highlight}
            </span>
          </h1>
          <p className="word-in mt-7 max-w-xl text-lg leading-relaxed text-fg-2/90 md:text-xl" style={{ animationDelay: "700ms" }}>
            {h.subtitle}
          </p>
          <div className="word-in mt-9 flex flex-wrap gap-3" style={{ animationDelay: "850ms" }}>
            <Link href={h.primaryCta.href} className="btn-primary">
              {h.primaryCta.label} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={h.secondaryCta.href} className="btn-ghost">
              {h.secondaryCta.label} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="word-in mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted" style={{ animationDelay: "1000ms" }}>
            {h.badges.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-400/15">
                  <Check className="h-3 w-3 text-emerald-300" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="word-in" style={{ animationDelay: "400ms" }}>
          <HeroBook cards={h.floatingCards} emblem={c.settings.favicon} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- BRANDS ---------------- */
export function BrandMarquee({ brands, heading }: { brands: Brand[]; heading?: string }) {
  if (!brands.length) return null;
  const half = Math.ceil(brands.length / 2);
  const rows = [brands.slice(0, half), brands.slice(half)].filter((r) => r.length);
  return (
    <section className="relative border-y border-fg/[0.06] bg-fg/[0.012] py-10" aria-label="Platforms">
      {heading && <p className="container-x mb-7 text-center text-sm uppercase tracking-[0.22em] text-muted-2">{heading}</p>}
      <div className="fade-x marquee-pause space-y-5 overflow-hidden">
        {rows.map((row, ri) => {
          const items = [...row, ...row, ...row, ...row];
          return (
            <div key={ri} className={`marquee ${ri % 2 ? "reverse" : ""}`} style={{ ["--dur" as string]: `${row.length * 6}s` }}>
              {items.map((b, i) => (
                <div key={i} className="group mx-3 flex h-16 min-w-[190px] items-center justify-center rounded-2xl border border-fg/[0.06] bg-fg/[0.02] px-7 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.04]">
                  <BrandLogo b={b} />
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
export function ServicesGrid({ services, heading }: { services: Service[]; heading: Content["home"]["servicesHeading"] }) {
  const list = services.filter((s) => s.published && s.category === "main");
  return (
    <section id="services" className="section relative">
      <div className="container-x">
        <SectionHead eyebrow={heading.eyebrow} title={heading.title} text={heading.text} center={false}>
          <Link href="/contact-us" className="btn-ghost shrink-0">
            Get a free quote <ArrowRight className="h-4 w-4" />
          </Link>
        </SectionHead>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <Link
              key={s.slug}
              href={`/${s.slug}`}
              className="card card-hover spotlight reveal group flex flex-col overflow-hidden p-7"
              style={{ ["--d" as string]: `${(i % 3) * 90}ms` }}
            >
              <div className="mb-8 flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-emerald-400/20 to-teal-400/5 text-emerald-300 transition group-hover:scale-110 group-hover:from-emerald-400 group-hover:to-teal-500 group-hover:text-[#03140a]">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <span className="font-display text-4xl font-bold text-fg/[0.07] transition group-hover:text-emerald-400/20">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-fg">{s.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{s.short}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-300">
                Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY ---------------- */
export function WhyGrid({ why }: { why: Content["home"]["why"] }) {
  return (
    <section className="section relative">
      <div className="container-x">
        <SectionHead eyebrow={why.eyebrow} title={why.title} text={why.text} />
        <div className="grid gap-px overflow-hidden rounded-[1.6rem] border border-fg/[0.07] bg-fg/[0.07] sm:grid-cols-2 lg:grid-cols-3">
          {why.items.map((f, i) => (
            <div key={f.title} className="spotlight reveal group relative bg-surface p-8 transition hover:bg-surface-2" style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}>
              <Icon name={f.icon} className="h-9 w-9 text-emerald-400 transition group-hover:scale-110" />
              <h3 className="mt-6 font-display text-xl font-semibold text-fg">{f.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROCESS ---------------- */
export function Process({ eyebrow, title, steps }: { eyebrow?: string; title: string; steps: Step[] }) {
  return (
    <section className="section relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.06] blur-[120px]" />
      <div className="container-x relative">
        <SectionHead eyebrow={eyebrow} title={title} />
        <ProcessTimeline steps={steps} />
      </div>
    </section>
  );
}

export function AuthorsShowcase({ authors, heading, limit }: { authors: Author[]; heading: { eyebrow: string; title: string; text: string }; limit?: number }) {
  const list = authors.filter((a) => a.published).slice(0, limit);
  if (!list.length) return null;
  return (
    <section className="section">
      <div className="container-x">
        <SectionHead eyebrow={heading.eyebrow} title={heading.title} text={heading.text} center={false}>
          <Link href="/our-premium-author" className="btn-ghost shrink-0">
            All premium authors <ArrowRight className="h-4 w-4" />
          </Link>
        </SectionHead>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a, i) => (
            <SiteCard key={a.id} index={i} name={a.name} subtitle={a.tagline} description={a.description} url={a.url} image={a.image} tag={a.book ? `📖 ${a.book}` : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioPreview({ items, heading }: { items: PortfolioItem[]; heading: { eyebrow: string; title: string; text: string } }) {
  const list = items.filter((p) => p.published).slice(0, 6);
  if (!list.length) return null;
  return (
    <section className="section">
      <div className="container-x">
        <SectionHead eyebrow={heading.eyebrow} title={heading.title} text={heading.text} center={false}>
          <Link href="/portfolio" className="btn-ghost shrink-0">
            View full portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </SectionHead>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <SiteCard key={p.id} index={i} name={p.name} subtitle={p.title} url={p.url} image={p.image} tag={p.category} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS (two opposite-direction rows, pause on hover) ---------------- */
function initials(n: string) {
  return n
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

function highlight(text: string, brand: string) {
  const parts = text.split(new RegExp(`(${brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
  return parts.map((p, i) => (p.toLowerCase() === brand.toLowerCase() ? <span key={i} className="font-semibold text-emerald-300">{p}</span> : p));
}

function TCard({ t, brand }: { t: Testimonial; brand: string }) {
  const full = Math.floor(t.rating);
  return (
    <figure className="mx-3 w-[330px] shrink-0 rounded-[1.4rem] border border-fg/[0.09] bg-gradient-to-b from-card-a to-card-b p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,.9)] transition-colors duration-300 hover:border-emerald-400/40 sm:w-[380px] sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {t.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-emerald-400/30" />
          ) : (
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 font-display text-sm font-bold text-[#03140a] shadow-[0_0_24px_-6px_rgba(34,197,94,.8)]">
              {initials(t.name)}
            </span>
          )}
          <figcaption>
            <div className="font-semibold text-fg">{t.name}</div>
            <p className="text-[13px] text-muted">{t.role}</p>
          </figcaption>
        </div>
        <Quote className="h-7 w-7 shrink-0 rotate-180 fill-emerald-400/20 text-emerald-400/50" />
      </div>
      <div className="mt-5 flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`h-4 w-4 ${i < full ? "fill-amber-400 text-amber-400" : i < t.rating ? "fill-amber-400/50 text-amber-400" : "text-muted-2"}`} />
        ))}
      </div>
      <blockquote className="mt-4 text-[15px] leading-[1.75] text-fg-2">{highlight(t.text, brand)}</blockquote>
    </figure>
  );
}

export function Testimonials({ items, heading, brand }: { items: Testimonial[]; heading: { eyebrow: string; title: string; text: string }; brand: string }) {
  const list = items.filter((t) => t.published);
  if (!list.length) return null;
  const rowA = list.filter((_, i) => i % 2 === 0);
  const rowB = list.filter((_, i) => i % 2 === 1);
  const rows = rowB.length ? [rowA, rowB] : [rowA];
  return (
    <section className="section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,.08),transparent_65%)]" />
      <div className="container-x relative">
        <SectionHead eyebrow={heading.eyebrow} title={heading.title} text={heading.text} />
      </div>
      <div className="relative space-y-6">
        {rows.map((row, ri) => {
          let base = row;
          while (base.length < 6) base = [...base, ...row];
          return (
            <div key={ri} className="fade-x marquee-pause overflow-hidden py-2">
              <div className={`marquee ${ri % 2 ? "reverse" : ""}`} style={{ ["--dur" as string]: `${base.length * 9}s` }}>
                {[...base, ...base].map((t, i) => (
                  <TCard key={i} t={t} brand={brand} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
export function CtaBand({ cta, phone }: { cta: Content["home"]["cta"]; phone?: string }) {
  return (
    <section className="section !pt-6">
      <div className="container-x">
        <div className="cta-band reveal relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-gradient-to-br from-[#06331d] via-[#052219] to-[#04121f] px-6 py-14 text-center md:px-16 md:py-20">
          <div className="grid-bg absolute inset-0 opacity-60" />
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/25 blur-[100px]" />
          <div className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-teal-400/20 blur-[100px]" />
          <div className="relative">
            <h2 className="h-section mx-auto max-w-3xl text-fg">{cta.title}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-fg-2">{cta.text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href={cta.href} className="btn-primary">
                {cta.button} <ArrowRight className="h-4 w-4" />
              </Link>
              {phone && (
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="btn-ghost">
                  Call {phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- INNER PAGE HERO ---------------- */
export function PageHero({ eyebrow, title, subtitle, crumbs, children }: { eyebrow?: string; title: string; subtitle?: string; crumbs?: { label: string; href?: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative -mt-[78px] overflow-hidden pt-[78px]">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute left-1/2 top-0 h-[28rem] w-[50rem] -translate-x-1/2 rounded-full bg-emerald-500/[0.14] blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg" />
      </div>
      <div className="container-x relative flex flex-col items-center py-20 text-center md:py-28">
        {crumbs && (
          <nav className="word-in mb-6 flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-fg">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <span className="text-muted-2">/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-fg">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-emerald-300">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <span className="eyebrow word-in mb-6" style={{ animationDelay: "80ms" }}>
            {eyebrow}
          </span>
        )}
        <h1 className="word-in max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight text-fg sm:text-5xl lg:text-6xl" style={{ animationDelay: "150ms" }} dangerouslySetInnerHTML={{ __html: accent(title) }} />
        {subtitle && (
          <p className="word-in mt-6 max-w-2xl text-lg leading-relaxed text-fg-2/90" style={{ animationDelay: "300ms" }}>
            {subtitle}
          </p>
        )}
        {children && (
          <div className="word-in mt-9" style={{ animationDelay: "420ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f, i) => (
        <div key={f.title + i} className="card card-hover spotlight reveal p-7" style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}>
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
            <Icon name={f.icon} className="h-5 w-5" />
          </span>
          <h3 className="mt-5 font-display text-xl font-semibold text-fg">{f.title}</h3>
          <p className="mt-2.5 leading-relaxed text-muted">{f.text}</p>
        </div>
      ))}
    </div>
  );
}
