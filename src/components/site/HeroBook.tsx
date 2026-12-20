"use client";

import { useEffect, useRef } from "react";
import { Star, TrendingUp, BookOpen } from "lucide-react";

export default function HeroBook({ cards, emblem }: { cards: { title: string; text: string }[]; emblem: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--px", String(x));
        el.style.setProperty("--py", String(y));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const icons = [TrendingUp, Star, BookOpen];

  return (
    <div ref={wrap} className="relative mx-auto aspect-square w-full max-w-[560px] [--px:0] [--py:0]" style={{ perspective: "1400px" }}>
      {/* glow rings */}
      <div className="absolute inset-[6%] rounded-full border border-emerald-400/20" />
      <div className="absolute inset-[6%] animate-[spin-slow_22s_linear_infinite] rounded-full" style={{ background: "conic-gradient(from 0deg, transparent 0 70%, rgba(45,212,191,.9) 82%, rgba(74,222,128,1) 88%, transparent 92%)", mask: "radial-gradient(circle, transparent 69.4%, #000 69.6%, #000 70.2%, transparent 70.4%)", WebkitMask: "radial-gradient(circle, transparent 69.4%, #000 69.6%, #000 70.2%, transparent 70.4%)" }} />
      <div className="absolute inset-[16%] animate-[spin-slow_34s_linear_infinite_reverse] rounded-full border border-dashed border-teal-300/15" />
      <div className="absolute inset-[22%] rounded-full bg-emerald-500/20 blur-[80px]" />
      {/* particles */}
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-emerald-300"
          style={{
            left: `${50 + 44 * Math.cos((i / 14) * Math.PI * 2)}%`,
            top: `${50 + 44 * Math.sin((i / 14) * Math.PI * 2)}%`,
            opacity: 0.25 + (i % 4) * 0.18,
            boxShadow: "0 0 10px #4ade80",
            animation: `float ${3 + (i % 5)}s ease-in-out ${i * 0.3}s infinite`,
          }}
        />
      ))}

      {/* 3D book */}
      <div className="absolute inset-0 grid place-items-center" style={{ transform: "translate3d(calc(var(--px) * -24px), calc(var(--py) * -24px), 0)" }}>
        <div style={{ transform: "rotateY(calc(var(--px) * 18deg)) rotateX(calc(var(--py) * -12deg))", transformStyle: "preserve-3d", transition: "transform .2s ease-out" }}>
          <div ref={book} className="relative h-[300px] w-[210px] sm:h-[360px] sm:w-[250px]" style={{ transformStyle: "preserve-3d", animation: "book-sway 7s ease-in-out infinite" }}>
            {/* pages block */}
            <div className="absolute inset-y-[6px] right-0 w-[34px] origin-right rounded-r-sm" style={{ transform: "rotateY(90deg) translateZ(0px) translateX(17px)", background: "repeating-linear-gradient(90deg,#f8fafc 0 2px,#e2e8f0 2px 3px)" }} />
            {/* back */}
            <div className="absolute inset-0 rounded-md bg-[#04101f]" style={{ transform: "translateZ(-34px)" }} />
            {/* spine */}
            <div className="absolute inset-y-0 left-0 w-[34px] origin-left bg-gradient-to-r from-[#062014] to-[#0b2f1d]" style={{ transform: "rotateY(-90deg)" }} />
            {/* front cover */}
            <div className="absolute inset-0 overflow-hidden rounded-r-md rounded-l-sm border border-white/10 shadow-[30px_40px_80px_-20px_rgba(0,0,0,.8)]" style={{ background: "linear-gradient(160deg,#0b1f3a 0%,#071428 55%,#04101f 100%)", transform: "translateZ(0.5px)" }}>
              <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/50 to-transparent" />
              <div className="absolute inset-3 rounded border border-emerald-400/30" />
              <div className="absolute inset-0 flex flex-col items-center justify-between px-6 py-8 text-center">
                <p className="font-display text-[11px] tracking-[0.35em] text-emerald-300/80">BESTSELLING EDITION</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={emblem} alt="" className="h-24 w-24 rounded-xl object-cover opacity-95 sm:h-28 sm:w-28" />
                <div>
                  <p className="font-display text-2xl font-bold leading-tight text-white sm:text-[28px]">
                    Your Story,
                    <br />
                    <span className="shimmer-text">Published.</span>
                  </p>
                  <div className="mx-auto my-3 h-px w-16 bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
                  <p className="text-[11px] uppercase tracking-[0.3em] text-slate-400">Your Name Here</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,.12)_45%,transparent_55%)]" />
            </div>
          </div>
        </div>
      </div>

      {/* floating cards */}
      {cards.slice(0, 3).map((c, i) => {
        const I = icons[i % icons.length];
        const pos = ["left-0 top-[16%] sm:-left-4", "right-0 bottom-[14%] sm:-right-2", "left-[6%] bottom-[4%]"][i];
        return (
          <div
            key={i}
            className={`card absolute ${pos} hidden items-center gap-3 sm:flex rounded-2xl px-4 py-3 shadow-2xl`}
            style={{ animation: `float ${5 + i}s ease-in-out ${i * 0.8}s infinite`, transform: "translate3d(calc(var(--px) * 30px), calc(var(--py) * 30px), 0)" }}
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-[#03140a]">
              <I className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-display text-sm font-semibold text-fg">{c.title}</span>
              <span className="block text-xs text-muted">{c.text}</span>
            </span>
          </div>
        );
      })}
      {/* mobile: show the cards as chips under the book */}
      <div className="absolute inset-x-0 -bottom-4 flex justify-center gap-2.5 sm:hidden">
        {cards.slice(0, 2).map((c, i) => {
          const I = icons[i % icons.length];
          return (
            <div key={i} className="card flex items-center gap-2 rounded-xl px-2.5 py-2 shadow-xl" style={{ animation: `float ${5 + i}s ease-in-out ${i * 0.8}s infinite` }}>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 text-[#03140a]">
                <I className="h-3.5 w-3.5" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-[12px] font-semibold text-fg">{c.title}</span>
                <span className="block text-[10px] text-muted">{c.text}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
