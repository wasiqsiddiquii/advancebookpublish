import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { getContent } from "@/lib/content";
import { PageHero } from "@/components/site/Sections";
import { ContactForm, FaqList } from "@/components/site/Interactive";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  const p = seo.pages["contact-us"];
  return { title: p?.title || "Contact Us", description: p?.description, alternates: { canonical: "/contact-us" } };
}

export default async function ContactPage() {
  const c = await getContent();
  const { contact } = c;
  const cards = [
    ...contact.phones.map((p, i) => ({ icon: Phone, label: i === 0 ? "Call us" : "Alternate line", value: p, href: `tel:${p.replace(/[^\d+]/g, "")}` })),
    ...contact.emails.map((e) => ({ icon: Mail, label: "Email us", value: e, href: `mailto:${e}` })),
    { icon: MapPin, label: "Visit our office", value: contact.address, href: `https://maps.google.com/?q=${encodeURIComponent(contact.mapQuery || contact.address)}` },
    ...(contact.hours ? [{ icon: Clock, label: "Business hours", value: contact.hours, href: "" }] : []),
  ];
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's Talk About *Your Book*" subtitle="Share your idea or manuscript and get a free consultation and quote. We reply within 24 hours." crumbs={[{ label: "Contact Us" }]} />
      <section className="section !pt-4">
        <div className="container-x grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {cards.map((k, i) => {
              const Inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-[#03140a]">
                    <k.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{k.label}</span>
                    <span className="block font-display text-lg font-semibold text-fg">{k.value}</span>
                  </span>
                </>
              );
              return k.href ? (
                <a key={i} href={k.href} target={k.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card card-hover reveal flex items-center gap-4 p-5" style={{ ["--d" as string]: `${i * 70}ms` }}>
                  {Inner}
                </a>
              ) : (
                <div key={i} className="card reveal flex items-center gap-4 p-5">
                  {Inner}
                </div>
              );
            })}
          </div>
          <div className="card reveal p-7 md:p-10">
            <h2 className="font-display text-3xl font-bold text-fg">Send us a message</h2>
            <p className="mb-8 mt-2 text-muted">Fields marked * are required. Your manuscript and ideas are kept strictly confidential.</p>
            <ContactForm services={c.services.filter((s) => s.published)} />
          </div>
        </div>
      </section>
      <section className="pb-20">
        <div className="container-x">
          <div className="reveal overflow-hidden rounded-[1.6rem] border border-fg/10">
            <iframe
              title="Office location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery || contact.address)}&z=15&output=embed`}
              className="map-frame h-[380px] w-full grayscale invert-[.92] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
      <section className="section !pt-0">
        <div className="container-x max-w-4xl">
          <h2 className="h-section mb-10 text-center text-fg">
            Frequently Asked <span className="grad-text">Questions</span>
          </h2>
          <FaqList faqs={c.faqs} />
        </div>
      </section>
    </>
  );
}
