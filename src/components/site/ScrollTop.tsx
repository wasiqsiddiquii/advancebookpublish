"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Branded scroll-to-top button with a ring showing how far down the page you are. */
export default function ScrollTop({ inline = false }: { inline?: boolean }) {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setP(max > 0 ? window.scrollY / max : 0);
        setShow(window.scrollY > 500);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const R = 21;
  const C = 2 * Math.PI * R;

  return (
    <div
      className={
        inline
          ? `grid place-items-center transition-all duration-500 ${show ? "mb-3 h-12 opacity-100" : "pointer-events-none mb-0 h-0 opacity-0"}`
          : ""
      }
    >
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      title="Back to top"
      className={`group ${inline ? "relative" : "fixed bottom-6 right-6 z-[65]"} grid h-12 w-12 place-items-center rounded-full border border-fg/10 bg-surface/90 text-emerald-400 shadow-[0_10px_30px_-10px_rgba(0,0,0,.6)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-[0_0_30px_-6px_rgba(34,197,94,.7)] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden>
        <circle cx="24" cy="24" r={R} fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="2.5" />
        <circle cx="24" cy="24" r={R} fill="none" stroke="url(#st-grad)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} />
        <defs>
          <linearGradient id="st-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4ade80" />
            <stop offset="1" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
      </svg>
      <ArrowUp className="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
    </div>
  );
}
