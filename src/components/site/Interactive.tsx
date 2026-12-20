"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Plus, Send, CheckCircle2, Loader2 } from "lucide-react";
import type { Faq, PortfolioItem, Stat } from "@/lib/types";
import SiteCard from "./SiteCard";

/* ---------------- animated counters ---------------- */
function fmt(n: number, decimals: number) {
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
function Counter({ s }: { s: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const decimals = String(s.value).includes(".") ? String(s.value).split(".")[1].length : 0;
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1800;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setV(s.value * (1 - Math.pow(1 - p, 4)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [s.value]);
  return (
    <span ref={ref}>
      {fmt(v, decimals)}
      <span className="text-emerald-400">{s.suffix}</span>
    </span>
  );
}

export function Stats({ stats, title, text }: { stats: Stat[]; title: string; text: string }) {
  return (
    <section className="section relative">
      <div className="container-x">
        <div className="card relative grid gap-10 overflow-hidden p-8 md:p-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-[90px]" />
          <div className="reveal">
            <h2 className="h-section text-fg">{title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{text}</p>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-fg/[0.07] bg-fg/[0.07]">
            {stats.map((s, i) => (
              <div key={i} className="reveal bg-surface p-6 md:p-8" style={{ ["--d" as string]: `${i * 90}ms` }}>
                <div className="font-display text-3xl font-bold text-fg md:text-5xl">
                  <Counter s={s} />
                </div>
                <p className="mt-2 text-sm text-muted md:text-base">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  const list = faqs.filter((f) => f.published);
  const [open, setOpen] = useState<string | null>(list[0]?.id ?? null);
  return (
    <div className="space-y-3">
      {list.map((f) => {
        const isOpen = open === f.id;
        return (
          <div key={f.id} className={`rounded-2xl border transition-colors ${isOpen ? "border-emerald-400/35 bg-emerald-400/[0.04]" : "border-fg/[0.08] bg-fg/[0.02]"}`}>
            <button onClick={() => setOpen(isOpen ? null : f.id)} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left" aria-expanded={isOpen}>
              <span className="font-display text-lg font-semibold text-fg">{f.question}</span>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${isOpen ? "rotate-45 border-emerald-400 bg-emerald-400 text-[#03140a]" : "border-fg/15 text-fg-2"}`}>
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="px-6 pb-6 leading-relaxed text-muted">{f.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Portfolio with filters ---------------- */
export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const list = items.filter((p) => p.published);
  const cats = useMemo(() => ["All", ...Array.from(new Set(list.map((p) => p.category).filter(Boolean)))], [list]);
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? list : list.filter((p) => p.category === cat);
  return (
    <>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-5 py-2 text-sm transition ${cat === c ? "border-emerald-400 bg-emerald-400 font-semibold text-[#03140a]" : "border-fg/10 bg-fg/[0.03] text-fg-2 hover:border-emerald-400/40"}`}
          >
            {c}
            <span className="ml-2 opacity-60">{c === "All" ? list.length : list.filter((p) => p.category === c).length}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <div key={p.id} className={i === 0 && cat === "All" ? "md:col-span-2 lg:col-span-2 lg:row-span-1" : ""}>
            <SiteCard index={i} name={p.name} subtitle={p.title} description={p.description} url={p.url} image={p.image} tag={p.category} />
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------- Contact form ---------------- */
export function ContactForm({ services, source = "Contact form", compact = false }: { services: { slug: string; title: string }[]; source?: string; compact?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState("sending");
    setErr("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, source }) });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Something went wrong");
      setState("done");
    } catch (er) {
      setErr((er as Error).message);
      setState("error");
    }
  }
  if (state === "done") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.06] p-10 text-center">
        <CheckCircle2 className="h-14 w-14 text-emerald-400" />
        <h3 className="mt-4 font-display text-2xl font-semibold text-fg">Thank you!</h3>
        <p className="mt-2 max-w-sm text-fg-2">Your message has been received. A publishing consultant will contact you within 24 hours.</p>
      </div>
    );
  }
  const field = "w-full rounded-xl border border-fg/10 bg-fg/[0.03] px-4 py-3.5 text-fg placeholder:text-muted-2 outline-none transition focus:border-emerald-400/60 focus:bg-fg/[0.05] focus:ring-4 focus:ring-emerald-400/10";
  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <input required name="name" placeholder="Full name *" className={field} aria-label="Full name" />
        <input required type="email" name="email" placeholder="Email address *" className={field} aria-label="Email" />
      </div>
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <input name="phone" placeholder="Phone number" className={field} aria-label="Phone" />
        <select name="service" className={field + " appearance-none"} defaultValue="" aria-label="Service">
          <option value="" className="bg-surface">
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.title} className="bg-surface">
              {s.title}
            </option>
          ))}
          <option value="Other" className="bg-surface">
            Other
          </option>
        </select>
      </div>
      <textarea name="message" rows={compact ? 4 : 5} placeholder="Tell us about your book or idea..." className={field + " resize-none"} aria-label="Message" />
      {state === "error" && <p className="text-sm text-red-400">{err}</p>}
      <button disabled={state === "sending"} className="btn-primary w-full disabled:opacity-70 sm:w-auto">
        {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {state === "sending" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
