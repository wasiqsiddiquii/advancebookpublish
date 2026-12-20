import Link from "next/link";
import { Mail, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import type { Content } from "@/lib/types";
import { SocialIcon } from "./Social";
import { Logo } from "./Header";

export default function Footer({ c }: { c: Content }) {
  const { settings, contact, services } = c;
  const year = new Date().getFullYear();
  const main = services.filter((s) => s.published && s.category === "main");
  const fiction = services.filter((s) => s.published && s.category === "fiction");
  const marquee = Array.from({ length: 6 }, () => settings.footerMarqueeText || settings.siteName);

  return (
    <footer className="relative overflow-hidden border-t border-fg/[0.06] bg-bg-2">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo settings={settings} className="h-14" />
          <p className="mt-5 max-w-sm leading-relaxed text-muted">{settings.footerAbout}</p>
          <div className="mt-6 flex gap-2.5">
            {settings.socials.filter((s) => s.url).map((s) => (
              <a
                key={s.platform + s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.platform}
                className="grid h-10 w-10 place-items-center rounded-full border border-fg/10 bg-fg/[0.03] text-fg-2 transition hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-400/10 hover:text-emerald-300"
              >
                <SocialIcon platform={s.platform} />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="font-display text-lg font-semibold text-fg">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-[15px] text-muted">
            {[
              ["Home", "/"],
              ["About Us", "/about"],
              ["Premium Authors", "/our-premium-author"],
              ["Sample Books", "/sample-books"],
              ["Portfolio", "/portfolio"],
              ["Contact Us", "/contact-us"],
            ].map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="transition hover:text-emerald-300">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-lg font-semibold text-fg">Services</h3>
          <ul className="mt-5 grid grid-cols-1 gap-3 text-[15px] text-muted">
            {main.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="transition hover:text-emerald-300">
                  {s.title}
                </Link>
              </li>
            ))}
            {fiction.length > 0 && (
              <li className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-[13px] text-muted-2">
                {fiction.map((s) => (
                  <Link key={s.slug} href={`/${s.slug}`} className="hover:text-emerald-300">
                    {s.title}
                  </Link>
                ))}
              </li>
            )}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-lg font-semibold text-fg">Office</h3>
          <ul className="mt-5 space-y-4 text-[15px] text-muted">
            {contact.emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="flex items-start gap-3 hover:text-emerald-300">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> {e}
                </a>
              </li>
            ))}
            {contact.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/[^\d+]/g, "")}`} className="flex items-start gap-3 hover:text-emerald-300">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> {p}
                </a>
              </li>
            ))}
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> {contact.address}
            </li>
            {contact.hours && (
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> {contact.hours}
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="relative overflow-hidden border-y border-fg/[0.05] py-6" aria-hidden>
        <div className="marquee" style={{ ["--dur" as string]: "60s" }}>
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="mx-8 flex items-center gap-8 whitespace-nowrap font-display text-5xl font-bold text-transparent [-webkit-text-stroke:1px_var(--stroke)] md:text-7xl">
              {t}
              <span className="h-3 w-3 rounded-full bg-emerald-400/60" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-sm text-muted-2 md:flex-row">
        <p>{settings.copyright.replace("{year}", String(year))}</p>
        <div className="flex items-center gap-5">
          <Link href="/privacy-policy" className="hover:text-emerald-300">
            Privacy Policy
          </Link>
          <Link href="/terms-conditions" className="hover:text-emerald-300">
            Terms &amp; Conditions
          </Link>
          <Link href="/contact-us" className="inline-flex items-center gap-1 hover:text-emerald-300">
            Contact <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
