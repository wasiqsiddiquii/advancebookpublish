"use client";

import { useState } from "react";
import { marked } from "marked";
import { ExternalLink, Star } from "lucide-react";
import { useSection } from "../AdminContext";
import { Area, Field, Grid, IconPicker, ImageInput, ListEditor, Loading, Num, PageTitle, Panel, SaveBar, Select, StringList, Text, Toggle, slugify, uid } from "../ui";
import type { Author, Brand, Faq, Feature, PortfolioItem, Service, Step, Testimonial } from "@/lib/types";
import { BRAND_ICONS } from "@/lib/brand-icons";
import BrandLogo from "@/components/site/BrandLogo";

function Steps({ items, onChange }: { items: Step[]; onChange: (v: Step[]) => void }) {
  return (
    <ListEditor<Step>
      items={items}
      onChange={onChange}
      title={(s, i) => `${i + 1}. ${s.title}`}
      create={() => ({ title: "New step", text: "" })}
      addLabel="Add step"
      render={(s, up) => (
        <Grid>
          <Field label="Title">
            <Text value={s.title} onChange={(v) => up({ title: v })} />
          </Field>
          <Field label="Icon" hint="Leave as default to use the automatic icon">
            <IconPicker value={s.icon || ""} onChange={(v) => up({ icon: v })} />
          </Field>
          <Field label="Text" full>
            <Area value={s.text} onChange={(v) => up({ text: v })} rows={2} />
          </Field>
        </Grid>
      )}
    />
  );
}

function Features({ items, onChange }: { items: Feature[]; onChange: (v: Feature[]) => void }) {
  return (
    <ListEditor<Feature>
      items={items}
      onChange={onChange}
      title={(s) => s.title}
      create={() => ({ title: "New feature", text: "", icon: "Sparkles" })}
      addLabel="Add feature"
      render={(s, up) => (
        <Grid>
          <Field label="Title">
            <Text value={s.title} onChange={(v) => up({ title: v })} />
          </Field>
          <Field label="Icon">
            <IconPicker value={s.icon || ""} onChange={(v) => up({ icon: v })} />
          </Field>
          <Field label="Text" full>
            <Area value={s.text} onChange={(v) => up({ text: v })} rows={2} />
          </Field>
        </Grid>
      )}
    />
  );
}

function Heading({ v, on }: { v: { eyebrow: string; title: string; text: string }; on: (x: { eyebrow: string; title: string; text: string }) => void }) {
  return (
    <Grid cols={3}>
      <Field label="Small label">
        <Text value={v.eyebrow} onChange={(x) => on({ ...v, eyebrow: x })} />
      </Field>
      <Field label="Heading" hint="Wrap words in *asterisks* for gradient">
        <Text value={v.title} onChange={(x) => on({ ...v, title: x })} />
      </Field>
      <Field label="Sub text">
        <Text value={v.text} onChange={(x) => on({ ...v, text: x })} />
      </Field>
    </Grid>
  );
}

/* ---------------- Home ---------------- */
export function HomeEditor() {
  const s = useSection("home");
  const d = s.draft;
  if (!d) return <Loading />;
  const set = (p: Partial<typeof d>) => s.setDraft({ ...d, ...p });
  const h = d.hero;
  const setH = (p: Partial<typeof h>) => set({ hero: { ...h, ...p } });
  return (
    <>
      <PageTitle title="Home Page" desc="Edit the hero, statistics, section headings, why-us items, process and the call-to-action." />
      <Panel title="Hero section">
        <Grid>
          <Field label="Small label above headline" full>
            <Text value={h.eyebrow} onChange={(v) => setH({ eyebrow: v })} />
          </Field>
          <Field label="Headline (white)">
            <Text value={h.title} onChange={(v) => setH({ title: v })} />
          </Field>
          <Field label="Headline (green gradient)">
            <Text value={h.highlight} onChange={(v) => setH({ highlight: v })} />
          </Field>
          <Field label="Subtitle" full>
            <Area value={h.subtitle} onChange={(v) => setH({ subtitle: v })} rows={3} />
          </Field>
          <Field label="Primary button label">
            <Text value={h.primaryCta.label} onChange={(v) => setH({ primaryCta: { ...h.primaryCta, label: v } })} />
          </Field>
          <Field label="Primary button link">
            <Text value={h.primaryCta.href} onChange={(v) => setH({ primaryCta: { ...h.primaryCta, href: v } })} />
          </Field>
          <Field label="Secondary button label">
            <Text value={h.secondaryCta.label} onChange={(v) => setH({ secondaryCta: { ...h.secondaryCta, label: v } })} />
          </Field>
          <Field label="Secondary button link">
            <Text value={h.secondaryCta.href} onChange={(v) => setH({ secondaryCta: { ...h.secondaryCta, href: v } })} />
          </Field>
          <Field label="Check-mark badges">
            <StringList value={h.badges} onChange={(v) => setH({ badges: v })} />
          </Field>
          <Field label="Floating cards next to the book">
            <ListEditor
              items={h.floatingCards}
              onChange={(v) => setH({ floatingCards: v })}
              title={(c) => c.title}
              create={() => ({ title: "New", text: "" })}
              render={(c, up) => (
                <Grid>
                  <Text value={c.title} onChange={(v) => up({ title: v })} placeholder="Title" />
                  <Text value={c.text} onChange={(v) => up({ text: v })} placeholder="Text" />
                </Grid>
              )}
            />
          </Field>
        </Grid>
      </Panel>
      <Panel title="Brand slider heading">
        <Text value={d.brandsHeading} onChange={(v) => set({ brandsHeading: v })} />
      </Panel>
      <Panel title="Services section">
        <Heading v={d.servicesHeading} on={(v) => set({ servicesHeading: v })} />
      </Panel>
      <Panel title="Flow diagram (idea → Advance Book Publish → platforms)" right={<Toggle checked={d.flow.enabled} onChange={(v) => set({ flow: { ...d.flow, enabled: v } })} label="Show" />}>
        <Heading v={d.flow} on={(v) => set({ flow: { ...d.flow, ...v } })} />
        <div className="mt-4">
          <Grid>
            <Field label="Centre circle title">
              <Text value={d.flow.hubLabel} onChange={(v) => set({ flow: { ...d.flow, hubLabel: v } })} />
            </Field>
            <Field label="Centre circle small text">
              <Text value={d.flow.hubSub} onChange={(v) => set({ flow: { ...d.flow, hubSub: v } })} />
            </Field>
          </Grid>
        </div>
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-medium text-white">Left side — what authors bring</p>
            <Features items={d.flow.inputs} onChange={(v) => set({ flow: { ...d.flow, inputs: v } })} />
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-white">Right side — where the book goes</p>
            <Features items={d.flow.outputs} onChange={(v) => set({ flow: { ...d.flow, outputs: v } })} />
          </div>
        </div>
      </Panel>
      <Panel title="Statistics" desc="Animated counters. Use decimals like 4.5 if needed.">
        <Grid>
          <Field label="Heading">
            <Text value={d.statsHeading.title} onChange={(v) => set({ statsHeading: { ...d.statsHeading, title: v } })} />
          </Field>
          <Field label="Text">
            <Text value={d.statsHeading.text} onChange={(v) => set({ statsHeading: { ...d.statsHeading, text: v } })} />
          </Field>
        </Grid>
        <div className="mt-4">
          <ListEditor
            items={d.stats}
            onChange={(v) => set({ stats: v })}
            title={(x) => `${x.value}${x.suffix} — ${x.label}`}
            create={() => ({ value: 100, suffix: "+", label: "New stat" })}
            render={(x, up) => (
              <Grid cols={3}>
                <Field label="Number">
                  <Num value={x.value} step={0.1} onChange={(v) => up({ value: v })} />
                </Field>
                <Field label="Suffix">
                  <Text value={x.suffix} onChange={(v) => up({ suffix: v })} />
                </Field>
                <Field label="Label">
                  <Text value={x.label} onChange={(v) => up({ label: v })} />
                </Field>
              </Grid>
            )}
          />
        </div>
      </Panel>
      <Panel title="Why choose us">
        <Heading v={d.why} on={(v) => set({ why: { ...d.why, ...v } })} />
        <div className="mt-4">
          <Features items={d.why.items} onChange={(v) => set({ why: { ...d.why, items: v } })} />
        </div>
      </Panel>
      <Panel title="Process steps">
        <Grid>
          <Field label="Small label">
            <Text value={d.process.eyebrow} onChange={(v) => set({ process: { ...d.process, eyebrow: v } })} />
          </Field>
          <Field label="Heading">
            <Text value={d.process.title} onChange={(v) => set({ process: { ...d.process, title: v } })} />
          </Field>
        </Grid>
        <div className="mt-4">
          <Steps items={d.process.steps} onChange={(v) => set({ process: { ...d.process, steps: v } })} />
        </div>
      </Panel>
      <Panel title="Section headings">
        <div className="space-y-5">
          <div>
            <p className="mb-2 text-sm text-slate-400">Premium authors</p>
            <Heading v={d.authorsHeading} on={(v) => set({ authorsHeading: v })} />
          </div>
          <div>
            <p className="mb-2 text-sm text-slate-400">Portfolio</p>
            <Heading v={d.portfolioHeading} on={(v) => set({ portfolioHeading: v })} />
          </div>
          <div>
            <p className="mb-2 text-sm text-slate-400">Testimonials</p>
            <Heading v={d.testimonialsHeading} on={(v) => set({ testimonialsHeading: v })} />
          </div>
          <div>
            <p className="mb-2 text-sm text-slate-400">FAQ</p>
            <Heading v={d.faqHeading} on={(v) => set({ faqHeading: v })} />
          </div>
        </div>
      </Panel>
      <Panel title="Call-to-action banner">
        <Grid>
          <Field label="Heading">
            <Text value={d.cta.title} onChange={(v) => set({ cta: { ...d.cta, title: v } })} />
          </Field>
          <Field label="Text">
            <Text value={d.cta.text} onChange={(v) => set({ cta: { ...d.cta, text: v } })} />
          </Field>
          <Field label="Button">
            <Text value={d.cta.button} onChange={(v) => set({ cta: { ...d.cta, button: v } })} />
          </Field>
          <Field label="Button link">
            <Text value={d.cta.href} onChange={(v) => set({ cta: { ...d.cta, href: v } })} />
          </Field>
        </Grid>
      </Panel>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- Services ---------------- */
export function ServicesEditor() {
  const s = useSection("services");
  if (!s.draft) return <Loading />;
  return (
    <>
      <PageTitle title="Services" desc="Each service has its own page at /slug. Add new services, edit content and SEO, or hide them. Add the link to the menu in Header & Footer." />
      <ListEditor<Service>
        items={s.draft}
        onChange={s.setDraft}
        title={(x) => `${x.title}${x.published ? "" : "  (hidden)"}  —  /${x.slug}`}
        create={() => ({
          slug: "new-service-" + uid().slice(0, 4),
          title: "New Service",
          category: "main",
          icon: "Sparkles",
          short: "",
          heroTitle: "",
          heroSubtitle: "",
          intro: "",
          features: [],
          process: [],
          benefits: [],
          image: "",
          seoTitle: "",
          seoDescription: "",
          published: false,
        })}
        addLabel="Add service"
        render={(x, up) => (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <Toggle checked={x.published} onChange={(v) => up({ published: v })} label="Published" />
              <a href={`/${x.slug}`} target="_blank" className="btn-sm">
                <ExternalLink className="h-3.5 w-3.5" /> Preview page
              </a>
            </div>
            <Grid>
              <Field label="Title">
                <Text value={x.title} onChange={(v) => up({ title: v })} />
              </Field>
              <Field label="URL slug" hint="Lowercase, hyphens only. Changing it changes the page URL.">
                <Text value={x.slug} onChange={(v) => up({ slug: slugify(v) })} />
              </Field>
              <Field label="Category">
                <Select
                  value={x.category}
                  onChange={(v) => up({ category: v as Service["category"] })}
                  options={[
                    { value: "main", label: "Main service (home grid + footer)" },
                    { value: "fiction", label: "Fiction genre (under Fiction Writing)" },
                  ]}
                />
              </Field>
              <Field label="Icon">
                <IconPicker value={x.icon} onChange={(v) => up({ icon: v })} />
              </Field>
              <Field label="Short description (cards)" full>
                <Area value={x.short} onChange={(v) => up({ short: v })} rows={2} />
              </Field>
              <Field label="Page headline">
                <Text value={x.heroTitle} onChange={(v) => up({ heroTitle: v })} />
              </Field>
              <Field label="Page sub-headline">
                <Text value={x.heroSubtitle} onChange={(v) => up({ heroSubtitle: v })} />
              </Field>
              <Field label="Introduction" full>
                <Area value={x.intro} onChange={(v) => up({ intro: v })} rows={5} />
              </Field>
              <Field label="Optional image">
                <ImageInput value={x.image} onChange={(v) => up({ image: v })} />
              </Field>
              <Field label="Benefits (check-list)">
                <StringList value={x.benefits} onChange={(v) => up({ benefits: v })} />
              </Field>
            </Grid>
            <div>
              <p className="mb-2 font-medium text-white">Features</p>
              <Features items={x.features} onChange={(v) => up({ features: v })} />
            </div>
            <div>
              <p className="mb-2 font-medium text-white">Process steps</p>
              <Steps items={x.process} onChange={(v) => up({ process: v })} />
            </div>
            <div className="rounded-xl border border-white/[0.07] p-4">
              <p className="mb-3 font-medium text-white">SEO</p>
              <Grid>
                <Field label="Meta title" hint={`${x.seoTitle.length}/60`}>
                  <Text value={x.seoTitle} onChange={(v) => up({ seoTitle: v })} />
                </Field>
                <Field label="Meta description" hint={`${x.seoDescription.length}/160`}>
                  <Area value={x.seoDescription} onChange={(v) => up({ seoDescription: v })} rows={2} />
                </Field>
              </Grid>
            </div>
          </div>
        )}
      />
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- Authors ---------------- */
export function AuthorsEditor() {
  const s = useSection("authors");
  if (!s.draft) return <Loading />;
  return (
    <>
      <PageTitle title="Premium Authors" desc="Authors shown on the home page and the Our Premium Authors page, with a website screenshot and clickable link." />
      <ListEditor<Author>
        items={s.draft}
        onChange={s.setDraft}
        title={(a) => a.name + (a.published ? "" : "  (hidden)")}
        thumb={(a) => (a.image ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={a.image} alt="" className="h-9 w-14 rounded object-cover object-top" /> : null)}
        create={() => ({ id: uid(), name: "New Author", tagline: "", description: "", book: "", url: "https://", image: "", published: true })}
        addLabel="Add premium author"
        render={(a, up) => (
          <div className="space-y-4">
            <Toggle checked={a.published} onChange={(v) => up({ published: v })} label="Published" />
            <Grid>
              <Field label="Author name">
                <Text value={a.name} onChange={(v) => up({ name: v })} />
              </Field>
              <Field label="Website URL">
                <Text value={a.url} onChange={(v) => up({ url: v })} />
              </Field>
              <Field label="Tagline">
                <Text value={a.tagline} onChange={(v) => up({ tagline: v })} />
              </Field>
              <Field label="Book title">
                <Text value={a.book} onChange={(v) => up({ book: v })} />
              </Field>
              <Field label="Description" full>
                <Area value={a.description} onChange={(v) => up({ description: v })} rows={3} />
              </Field>
              <Field label="Website screenshot" hint="Upload a screenshot or click Auto screenshot to capture the live site." full>
                <ImageInput value={a.image} onChange={(v) => up({ image: v })} screenshotOf={a.url} aspect="aspect-[16/10]" />
              </Field>
            </Grid>
          </div>
        )}
      />
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- Portfolio ---------------- */
export function PortfolioEditor() {
  const s = useSection("portfolio");
  if (!s.draft) return <Loading />;
  return (
    <>
      <PageTitle title="Portfolio" desc="Websites shown on the Portfolio page with thumbnails and links. Categories become filter buttons automatically." />
      <ListEditor<PortfolioItem>
        items={s.draft}
        onChange={s.setDraft}
        title={(a) => a.name + (a.published ? "" : "  (hidden)")}
        thumb={(a) => (a.image ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={a.image} alt="" className="h-9 w-14 rounded object-cover object-top" /> : null)}
        create={() => ({ id: uid(), name: "New Project", title: "", category: "Author Website", url: "https://", image: "", description: "", tags: [], published: true })}
        addLabel="Add portfolio website"
        render={(a, up) => (
          <div className="space-y-4">
            <Toggle checked={a.published} onChange={(v) => up({ published: v })} label="Published" />
            <Grid>
              <Field label="Name">
                <Text value={a.name} onChange={(v) => up({ name: v })} />
              </Field>
              <Field label="Website URL">
                <Text value={a.url} onChange={(v) => up({ url: v })} />
              </Field>
              <Field label="Subtitle / book">
                <Text value={a.title} onChange={(v) => up({ title: v })} />
              </Field>
              <Field label="Category (filter)">
                <Text value={a.category} onChange={(v) => up({ category: v })} />
              </Field>
              <Field label="Description" full>
                <Area value={a.description} onChange={(v) => up({ description: v })} rows={2} />
              </Field>
              <Field label="Thumbnail" full>
                <ImageInput value={a.image} onChange={(v) => up({ image: v })} screenshotOf={a.url} aspect="aspect-[16/10]" />
              </Field>
            </Grid>
          </div>
        )}
      />
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- Testimonials ---------------- */
export function TestimonialsEditor() {
  const s = useSection("testimonials");
  if (!s.draft) return <Loading />;
  return (
    <>
      <PageTitle title="Testimonials" desc="Shown in two auto-scrolling rows (they pause when hovered). Items alternate between the top and bottom rows." />
      <ListEditor<Testimonial>
        items={s.draft}
        onChange={s.setDraft}
        title={(t) => `${t.name} — ${t.role}${t.published ? "" : "  (hidden)"}`}
        create={() => ({ id: uid(), name: "Client Name", role: "Author, City", text: "", rating: 5, avatar: "", published: true })}
        addLabel="Add testimonial"
        render={(t, up) => (
          <div className="space-y-4">
            <Toggle checked={t.published} onChange={(v) => up({ published: v })} label="Published" />
            <Grid>
              <Field label="Name">
                <Text value={t.name} onChange={(v) => up({ name: v })} />
              </Field>
              <Field label="Role / location">
                <Text value={t.role} onChange={(v) => up({ role: v })} />
              </Field>
              <Field label="Review" full>
                <Area value={t.text} onChange={(v) => up({ text: v })} rows={4} />
              </Field>
              <Field label="Rating">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" onClick={() => up({ rating: n })} aria-label={`${n} stars`}>
                      <Star className={`h-7 w-7 ${n <= t.rating ? "fill-amber-400 text-amber-400" : "text-slate-600"}`} />
                    </button>
                  ))}
                </div>
              </Field>
              <Field label="Photo (optional — initials are used if empty)">
                <ImageInput value={t.avatar} onChange={(v) => up({ avatar: v })} small />
              </Field>
            </Grid>
          </div>
        )}
      />
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- FAQs ---------------- */
export function FaqsEditor() {
  const s = useSection("faqs");
  if (!s.draft) return <Loading />;
  return (
    <>
      <PageTitle title="FAQs" desc="Shown on the home, service and contact pages. Also used by the chatbot and Google FAQ rich results." />
      <ListEditor<Faq>
        items={s.draft}
        onChange={s.setDraft}
        title={(f) => f.question + (f.published ? "" : "  (hidden)")}
        create={() => ({ id: uid(), question: "New question?", answer: "", published: true })}
        addLabel="Add FAQ"
        render={(f, up) => (
          <div className="space-y-4">
            <Toggle checked={f.published} onChange={(v) => up({ published: v })} label="Published" />
            <Field label="Question">
              <Text value={f.question} onChange={(v) => up({ question: v })} />
            </Field>
            <Field label="Answer">
              <Area value={f.answer} onChange={(v) => up({ answer: v })} rows={4} />
            </Field>
          </div>
        )}
      />
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- Brands ---------------- */
export function BrandsEditor() {
  const s = useSection("brands");
  if (!s.draft) return <Loading />;
  return (
    <>
      <PageTitle title="Brand Slider" desc="Platforms shown in the scrolling logo slider (Amazon, Kindle, Barnes & Noble…). Upload a logo image or use a built-in icon / text style." />
      <ListEditor<Brand>
        items={s.draft}
        onChange={s.setDraft}
        title={(b) => b.name}
        thumb={(b) => (
          <span className="pointer-events-none flex h-9 w-36 scale-75 items-center justify-start overflow-hidden">
            <BrandLogo b={b} />
          </span>
        )}
        create={() => ({ id: uid(), name: "New Brand", icon: "", image: "", style: "" })}
        addLabel="Add brand"
        render={(b, up) => (
          <Grid>
            <Field label="Name">
              <Text value={b.name} onChange={(v) => up({ name: v })} />
            </Field>
            <Field label="Built-in icon">
              <Select value={b.icon} onChange={(v) => up({ icon: v })} options={[{ value: "", label: "None" }, ...Object.entries(BRAND_ICONS).map(([k, v]) => ({ value: k, label: v.title }))]} />
            </Field>
            <Field label="Text style">
              <Select
                value={b.style}
                onChange={(v) => up({ style: v })}
                options={[
                  { value: "", label: "Default" },
                  { value: "serif", label: "Serif" },
                  { value: "forbes", label: "Large serif (Forbes)" },
                  { value: "bold", label: "Bold" },
                  { value: "rounded", label: "Rounded lowercase" },
                  { value: "kindle", label: "Light lowercase (Kindle)" },
                ]}
              />
            </Field>
            <Field label="Logo image (optional, overrides icon/text)">
              <ImageInput value={b.image} onChange={(v) => up({ image: v })} small />
            </Field>
          </Grid>
        )}
      />
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- About ---------------- */
export function AboutEditor() {
  const s = useSection("about");
  const d = s.draft;
  if (!d) return <Loading />;
  const set = (p: Partial<typeof d>) => s.setDraft({ ...d, ...p });
  return (
    <>
      <PageTitle title="About Page" />
      <Panel>
        <Grid>
          <Field label="Title">
            <Text value={d.title} onChange={(v) => set({ title: v })} />
          </Field>
          <Field label="Subtitle">
            <Text value={d.subtitle} onChange={(v) => set({ subtitle: v })} />
          </Field>
          <Field label="Body (Markdown supported)" full>
            <Area value={d.body} onChange={(v) => set({ body: v })} rows={8} />
          </Field>
          <Field label="Mission">
            <Area value={d.mission} onChange={(v) => set({ mission: v })} rows={3} />
          </Field>
          <Field label="Vision">
            <Area value={d.vision} onChange={(v) => set({ vision: v })} rows={3} />
          </Field>
        </Grid>
      </Panel>
      <Panel title="Values">
        <Features items={d.values} onChange={(v) => set({ values: v })} />
      </Panel>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- Legal ---------------- */
export function LegalEditor() {
  const s = useSection("legal");
  const [tab, setTab] = useState<"privacy" | "terms">("privacy");
  const [preview, setPreview] = useState(false);
  const d = s.draft;
  if (!d) return <Loading />;
  const page = d[tab];
  const up = (p: Partial<typeof page>) => s.setDraft({ ...d, [tab]: { ...page, ...p } });
  return (
    <>
      <PageTitle title="Privacy Policy & Terms" desc="Edit your legal pages. Use Markdown: ## Heading, **bold**, - bullet, [link](url).">
        <a href={tab === "privacy" ? "/privacy-policy" : "/terms-conditions"} target="_blank" className="btn-sm">
          <ExternalLink className="h-3.5 w-3.5" /> View page
        </a>
      </PageTitle>
      <div className="mb-5 flex gap-2">
        {(["privacy", "terms"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 text-sm ${tab === t ? "bg-emerald-500 font-semibold text-[#03140a]" : "border border-white/10 text-slate-300"}`}>
            {t === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
          </button>
        ))}
      </div>
      <Panel right={<Toggle checked={preview} onChange={setPreview} label="Preview" />}>
        <Grid>
          <Field label="Page title">
            <Text value={page.title} onChange={(v) => up({ title: v })} />
          </Field>
          <Field label="Last updated">
            <Text value={page.updated} onChange={(v) => up({ updated: v })} />
          </Field>
        </Grid>
        <div className="mt-4">
          {preview ? (
            <div className="prose-abp max-h-[70vh] overflow-y-auto rounded-xl border border-white/10 p-6" dangerouslySetInnerHTML={{ __html: marked.parse(page.body, { async: false }) as string }} />
          ) : (
            <Area value={page.body} onChange={(v) => up({ body: v })} rows={26} mono />
          )}
        </div>
      </Panel>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- Chatbot ---------------- */
export function ChatbotEditor() {
  const s = useSection("chatbot");
  const d = s.draft;
  if (!d) return <Loading />;
  const set = (p: Partial<typeof d>) => s.setDraft({ ...d, ...p });
  return (
    <>
      <PageTitle title="AI Chatbot" desc="The robot assistant in the bottom-right corner. It only answers questions related to your brand and services, and saves visitors who share their email as leads." />
      <Panel title="General" right={<Toggle checked={d.enabled} onChange={(v) => set({ enabled: v })} label="Enabled" />}>
        <Grid>
          <Field label="Bot name">
            <Text value={d.name} onChange={(v) => set({ name: v })} />
          </Field>
          <Field label="Reply to off-topic questions">
            <Area value={d.offTopicReply} onChange={(v) => set({ offTopicReply: v })} rows={3} />
          </Field>
          <Field label="Greeting bubbles (shown on page load, in order)">
            <StringList value={d.greetings} onChange={(v) => set({ greetings: v })} area />
          </Field>
          <Field label="Quick-reply buttons">
            <StringList value={d.quickReplies} onChange={(v) => set({ quickReplies: v })} />
          </Field>
          <Field label="Extra instructions for AI mode" full hint="Used when an AI API key (Anthropic or OpenAI) is configured. The bot always knows your services, FAQs and contact details automatically.">
            <Area value={d.instructions} onChange={(v) => set({ instructions: v })} rows={4} />
          </Field>
        </Grid>
      </Panel>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}
