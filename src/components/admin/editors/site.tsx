"use client";

import { useSection } from "../AdminContext";
import { Area, Field, Grid, ImageInput, ListEditor, Loading, Num, PageTitle, Panel, SaveBar, Select, StringList, Text, Toggle } from "../ui";
import type { NavItem, Social } from "@/lib/types";

/* ---------------- Branding ---------------- */
export function BrandingEditor() {
  const s = useSection("settings");
  const d = s.draft;
  if (!d) return <Loading />;
  const set = (p: Partial<typeof d>) => s.setDraft({ ...d, ...p });
  return (
    <>
      <PageTitle title="Logo, Favicon & Branding" desc="Upload your logo and favicon, set the site name and the announcement bar at the top of every page." />
      <Panel title="Identity">
        <Grid>
          <Field label="Site name">
            <Text value={d.siteName} onChange={(v) => set({ siteName: v })} />
          </Field>
          <Field label="Tagline">
            <Text value={d.tagline} onChange={(v) => set({ tagline: v })} />
          </Field>
        </Grid>
      </Panel>
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Logo (dark mode)" desc="Transparent PNG/SVG with light text. Used on the dark theme and in the admin.">
          <ImageInput value={d.logo} onChange={(v) => set({ logo: v })} aspect="aspect-[2.3/1]" />
          <div className="mt-4 max-w-[220px]">
            <Field label="Header logo height (px)">
              <Num value={d.logoHeight} onChange={(v) => set({ logoHeight: v })} />
            </Field>
          </div>
        </Panel>
        <Panel title="Logo (light mode)" desc="Same logo with dark text, shown when the site is in light mode.">
          <div className="rounded-xl bg-[#f5f8fb] p-3">
            <ImageInput value={d.logoLight} onChange={(v) => set({ logoLight: v })} aspect="aspect-[2.3/1]" />
          </div>
        </Panel>
        <Panel title="Favicon" desc="Square image (PNG/ICO, at least 180×180). Shown in browser tabs and bookmarks.">
          <ImageInput value={d.favicon} onChange={(v) => set({ favicon: v })} small />
        </Panel>
      </div>
      <Panel title="Theme" desc="Visitors can switch between dark and light with the sun/moon button. Choose which one they see first.">
        <div className="flex flex-wrap items-center gap-3">
          {(["dark", "light"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => set({ defaultTheme: t })}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${d.defaultTheme === t ? "border-emerald-400 bg-emerald-400/10 text-white" : "border-white/10 text-slate-300"}`}
            >
              <span className={`h-8 w-12 rounded-md border ${t === "dark" ? "border-white/20 bg-[#030a16]" : "border-slate-300 bg-[#f5f8fb]"}`} />
              {t === "dark" ? "Dark (default)" : "Light"}
            </button>
          ))}
          <span className="ml-2">
            <Toggle checked={d.showThemeToggle} onChange={(v) => set({ showThemeToggle: v })} label="Show dark/light switch in header" />
          </span>
        </div>
      </Panel>
      <Panel title="Announcement bar" right={<Toggle checked={d.announcement.enabled} onChange={(v) => set({ announcement: { ...d.announcement, enabled: v } })} label="Show" />}>
        <Grid>
          <Field label="Badge">
            <Text value={d.announcement.badge} onChange={(v) => set({ announcement: { ...d.announcement, badge: v } })} />
          </Field>
          <Field label="Text">
            <Text value={d.announcement.text} onChange={(v) => set({ announcement: { ...d.announcement, text: v } })} />
          </Field>
          <Field label="Link text">
            <Text value={d.announcement.linkText} onChange={(v) => set({ announcement: { ...d.announcement, linkText: v } })} />
          </Field>
          <Field label="Link URL">
            <Text value={d.announcement.linkHref} onChange={(v) => set({ announcement: { ...d.announcement, linkHref: v } })} />
          </Field>
        </Grid>
      </Panel>
      <Panel title="Header button">
        <Grid>
          <Field label="Button label">
            <Text value={d.headerCta.label} onChange={(v) => set({ headerCta: { ...d.headerCta, label: v } })} />
          </Field>
          <Field label="Button link">
            <Text value={d.headerCta.href} onChange={(v) => set({ headerCta: { ...d.headerCta, href: v } })} />
          </Field>
        </Grid>
      </Panel>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- Header & Footer ---------------- */
function NavList({ items, onChange, depth }: { items: NavItem[]; onChange: (v: NavItem[]) => void; depth: number }) {
  return (
    <ListEditor<NavItem>
      items={items}
      onChange={onChange}
      title={(n) => n.label + (n.children?.length ? `  (${n.children.length} sub-items)` : "")}
      create={() => ({ label: depth ? "Sub link" : "New link", href: "/" })}
      addLabel={depth ? "Add dropdown item" : "Add menu item"}
      render={(n, up) => (
        <div className="space-y-4">
          <Grid>
            <Field label="Label">
              <Text value={n.label} onChange={(v) => up({ label: v })} />
            </Field>
            <Field label="Link" hint="e.g. /book-editing, /#services or https://…">
              <Text value={n.href} onChange={(v) => up({ href: v })} />
            </Field>
          </Grid>
          {depth < 2 && (
            <div>
              <p className="mb-2 text-[13px] font-medium text-slate-300">{depth === 0 ? "Dropdown items" : "Sub-items (shown as a group inside the dropdown)"}</p>
              <NavList items={n.children || []} onChange={(v) => up({ children: v.length ? v : undefined })} depth={depth + 1} />
            </div>
          )}
        </div>
      )}
    />
  );
}

export function HeaderFooterEditor() {
  const nav = useSection("nav");
  const st = useSection("settings");
  if (!nav.draft || !st.draft) return <Loading />;
  const d = st.draft;
  const setS = (p: Partial<typeof d>) => st.setDraft({ ...d, ...p });
  const dirty = nav.dirty || st.dirty;
  return (
    <>
      <PageTitle title="Header & Footer" desc="Edit the navigation menu (with dropdowns), footer text, social links and copyright." />
      <Panel title="Navigation menu" desc="Drag order with the arrows. Add sub-items to create a dropdown.">
        <NavList items={nav.draft} onChange={nav.setDraft} depth={0} />
      </Panel>
      <Panel title="Footer">
        <Grid>
          <Field label="About text" full>
            <Area value={d.footerAbout} onChange={(v) => setS({ footerAbout: v })} rows={3} />
          </Field>
          <Field label="Copyright" hint="{year} is replaced automatically">
            <Text value={d.copyright} onChange={(v) => setS({ copyright: v })} />
          </Field>
          <Field label="Big scrolling footer text">
            <Text value={d.footerMarqueeText} onChange={(v) => setS({ footerMarqueeText: v })} />
          </Field>
        </Grid>
      </Panel>
      <Panel title="Social links">
        <ListEditor<Social>
          items={d.socials}
          onChange={(v) => setS({ socials: v })}
          title={(x) => `${x.platform} — ${x.url}`}
          create={() => ({ platform: "facebook", url: "" })}
          addLabel="Add social link"
          render={(x, up) => (
            <Grid>
              <Field label="Platform">
                <Select
                  value={x.platform}
                  onChange={(v) => up({ platform: v })}
                  options={["facebook", "x", "linkedin", "instagram", "youtube", "tiktok", "pinterest", "whatsapp"].map((p) => ({ value: p, label: p }))}
                />
              </Field>
              <Field label="URL">
                <Text value={x.url} onChange={(v) => up({ url: v })} />
              </Field>
            </Grid>
          )}
        />
      </Panel>
      <SaveBar
        dirty={dirty}
        saving={nav.saving || st.saving}
        onSave={async () => {
          if (nav.dirty) await nav.save();
          if (st.dirty) await st.save();
        }}
        onDiscard={() => {
          nav.discard();
          st.discard();
        }}
      />
    </>
  );
}

/* ---------------- Contact ---------------- */
export function ContactEditor() {
  const s = useSection("contact");
  const d = s.draft;
  if (!d) return <Loading />;
  const set = (p: Partial<typeof d>) => s.setDraft({ ...d, ...p });
  return (
    <>
      <PageTitle title="Contact Details" desc="Phone numbers, emails and address used in the header, footer, contact page and chatbot." />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Phone numbers">
          <StringList value={d.phones} onChange={(v) => set({ phones: v })} placeholder="+1 (201) 800-4295" />
        </Panel>
        <Panel title="Email addresses">
          <StringList value={d.emails} onChange={(v) => set({ emails: v })} placeholder="info@advancebookpublish.com" />
        </Panel>
      </div>
      <Panel title="Office">
        <Grid>
          <Field label="Address">
            <Text value={d.address} onChange={(v) => set({ address: v })} />
          </Field>
          <Field label="Business hours">
            <Text value={d.hours} onChange={(v) => set({ hours: v })} />
          </Field>
          <Field label="Google Map search" hint="Address or place name shown on the contact page map">
            <Text value={d.mapQuery} onChange={(v) => set({ mapQuery: v })} />
          </Field>
        </Grid>
      </Panel>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}

/* ---------------- SEO ---------------- */
const PAGE_LABELS: Record<string, string> = {
  home: "Home page",
  about: "About Us",
  "contact-us": "Contact Us",
  "our-premium-author": "Our Premium Authors",
  "sample-books": "Sample Books",
  portfolio: "Portfolio",
  "privacy-policy": "Privacy Policy",
  "terms-conditions": "Terms & Conditions",
};

export function SeoEditor() {
  const s = useSection("seo");
  const d = s.draft;
  if (!d) return <Loading />;
  const set = (p: Partial<typeof d>) => s.setDraft({ ...d, ...p });
  return (
    <>
      <PageTitle title="SEO & Analytics" desc="Meta titles, descriptions, social sharing image, search-engine verification and tracking codes. Service-page SEO is edited inside each service." />
      <Panel title="Global SEO">
        <Grid>
          <Field label="Default title (home page)" full hint={`${d.defaultTitle.length}/60 characters recommended`}>
            <Text value={d.defaultTitle} onChange={(v) => set({ defaultTitle: v })} />
          </Field>
          <Field label="Title template" hint="%s is replaced by the page title">
            <Text value={d.titleTemplate} onChange={(v) => set({ titleTemplate: v })} />
          </Field>
          <Field label="Keywords" hint="Comma separated">
            <Text value={d.keywords} onChange={(v) => set({ keywords: v })} />
          </Field>
          <Field label="Meta description" full hint={`${d.description.length}/160 characters recommended`}>
            <Area value={d.description} onChange={(v) => set({ description: v })} rows={3} />
          </Field>
        </Grid>
        <div className="mt-5">
          <Toggle checked={d.indexing} onChange={(v) => set({ indexing: v })} label="Allow search engines to index the website" />
        </div>
      </Panel>
      <Panel title="Social share image (Open Graph)" desc="Shown when your site is shared on Facebook, LinkedIn, X, WhatsApp. 1200×630 recommended.">
        <ImageInput value={d.ogImage} onChange={(v) => set({ ogImage: v })} aspect="aspect-[1.9/1]" />
      </Panel>
      <Panel title="Page SEO">
        <div className="space-y-5">
          {Object.keys(PAGE_LABELS).map((k) => {
            const p = d.pages[k] || { title: "", description: "" };
            const up = (patch: Partial<typeof p>) => set({ pages: { ...d.pages, [k]: { ...p, ...patch } } });
            return (
              <div key={k} className="rounded-xl border border-white/[0.07] p-4">
                <p className="mb-3 font-medium text-white">
                  {PAGE_LABELS[k]} <span className="text-xs text-slate-500">/{k === "home" ? "" : k}</span>
                </p>
                <Grid>
                  <Field label="Meta title" hint={k === "home" ? "Leave empty to use the default title" : undefined}>
                    <Text value={p.title} onChange={(v) => up({ title: v })} />
                  </Field>
                  <Field label="Meta description">
                    <Text value={p.description} onChange={(v) => up({ description: v })} />
                  </Field>
                </Grid>
              </div>
            );
          })}
        </div>
      </Panel>
      <Panel title="Verification & tracking">
        <Grid>
          <Field label="Google Search Console verification code" hint="Only the content value of the meta tag">
            <Text value={d.googleVerification} onChange={(v) => set({ googleVerification: v })} />
          </Field>
          <Field label="Bing verification code">
            <Text value={d.bingVerification} onChange={(v) => set({ bingVerification: v })} />
          </Field>
          <Field label="Google Analytics 4 ID" hint="e.g. G-XXXXXXXXXX">
            <Text value={d.gaId} onChange={(v) => set({ gaId: v })} />
          </Field>
          <Field label="Google Tag Manager ID" hint="e.g. GTM-XXXXXXX">
            <Text value={d.gtmId} onChange={(v) => set({ gtmId: v })} />
          </Field>
          <Field label="Custom head code" full hint="Meta tags, pixels or scripts (e.g. Facebook Pixel). Loaded on every public page.">
            <Area value={d.headScripts} onChange={(v) => set({ headScripts: v })} rows={5} mono />
          </Field>
        </Grid>
      </Panel>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} onDiscard={s.discard} onReset={s.resetDefaults} />
    </>
  );
}
