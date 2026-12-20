"use client";

import { useEffect, useRef, useState } from "react";
import type { Step } from "@/lib/types";
import Icon from "@/components/Icon";

const DEFAULT_ICONS = ["MessageCircle", "PenLine", "BookUp", "Rocket", "Sparkles", "Trophy"];

/** Steps joined by a line that draws itself from left to right as the section scrolls into view. */
export default function ProcessTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const lastRef = useRef<HTMLLIElement>(null);
  const [lastTop, setLastTop] = useState(0);
  const [p, setP] = useState(0); // 0 → 1

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts when the steps enter the lower part of the screen, completes around the middle
      const start = vh * 0.9;
      const end = vh * 0.35;
      const v = (start - r.top) / (start - end + r.height * 0.35);
      setP(Math.max(0, Math.min(1, v)));
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    const measure = () => setLastTop(lastRef.current?.offsetTop || 0);
    measure();
    update();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  const n = steps.length;
  // fraction of the track at which each step's icon sits
  const at = (i: number) => (n <= 1 ? 0 : i / (n - 1));
  const pct = `${p * 100}%`;

  return (
    <div ref={ref} className="relative">
      {/* ---------- desktop horizontal track (between first & last icon centres) ---------- */}
      <div className="pointer-events-none absolute top-[44px] hidden md:block" style={{ left: `calc(100% / ${n} / 2)`, right: `calc(100% / ${n} / 2)` }} aria-hidden>
        <div className="absolute inset-x-0 top-0 h-[3px] -translate-y-1/2 rounded-full bg-fg/[0.08]" />
        <div className="absolute left-0 top-0 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-teal-500 via-emerald-400 to-emerald-300 shadow-[0_0_14px_rgba(34,197,94,.7)]" style={{ width: pct }} />
        <span
          className="absolute top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300 shadow-[0_0_0_5px_rgba(74,222,128,.18),0_0_22px_4px_rgba(74,222,128,.85)] transition-opacity duration-300"
          style={{ left: pct, opacity: p > 0.01 && p < 0.995 ? 1 : 0 }}
        />
      </div>
      {/* ---------- mobile vertical track ---------- */}
      <div className="pointer-events-none absolute left-[44px] top-[44px] md:hidden" style={{ height: lastTop }} aria-hidden>
        <div className="absolute inset-y-0 left-0 w-[3px] -translate-x-1/2 rounded-full bg-fg/[0.08]" />
        <div className="absolute left-0 top-0 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-teal-500 via-emerald-400 to-emerald-300 shadow-[0_0_14px_rgba(34,197,94,.7)]" style={{ height: pct }} />
        <span className="absolute left-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300 shadow-[0_0_22px_4px_rgba(74,222,128,.85)]" style={{ top: pct, opacity: p > 0.01 && p < 0.995 ? 1 : 0 }} />
      </div>

      <ol className="flex flex-col gap-12 md:grid md:gap-8" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => {
          const on = p >= at(i) - 0.001 && p > 0;
          return (
            <li key={i} ref={i === n - 1 ? lastRef : undefined} className="relative flex gap-5 md:flex-col md:items-center md:gap-0 md:px-4 md:text-center">
              <div
                className={`relative z-10 grid h-[88px] w-[88px] shrink-0 place-items-center rounded-[1.4rem] border transition-all duration-500 ${
                  on
                    ? "border-emerald-400/50 bg-surface text-emerald-400 shadow-[0_18px_40px_-16px_rgba(34,197,94,.55)]"
                    : "border-fg/10 bg-surface text-muted-2 shadow-[0_14px_30px_-18px_rgba(0,0,0,.5)]"
                }`}
              >
                <Icon name={s.icon || DEFAULT_ICONS[i % DEFAULT_ICONS.length]} className={`h-8 w-8 transition-transform duration-500 ${on ? "scale-110" : ""}`} />
                <span
                  className={`absolute -right-3 -top-3 grid h-9 w-9 place-items-center rounded-full border-[3px] border-bg font-display text-xs font-bold transition-all duration-500 ${
                    on ? "scale-100 bg-gradient-to-br from-emerald-400 to-emerald-600 text-white" : "scale-90 bg-fg/10 text-muted"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="md:mt-8">
                <h3 className={`font-display text-xl font-semibold transition-colors duration-500 ${on ? "text-fg" : "text-fg-2"}`}>{s.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted md:mx-auto md:max-w-[290px]">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
