"use client";

import { useEffect, useRef, useState } from "react";
import type { Feature } from "@/lib/types";
import Icon from "@/components/Icon";

type Pt = { x: number; y: number };

function curve(a: Pt, b: Pt) {
  const dx = (b.x - a.x) * 0.55;
  return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
}

function Node({ f, tone, refCb }: { f: Feature; tone: "in" | "out"; refCb?: (el: HTMLDivElement | null) => void }) {
  return (
    <div
      ref={refCb}
      className={`card flex items-center gap-3.5 rounded-2xl px-4 py-3.5 transition hover:-translate-y-0.5 ${tone === "out" ? "border-emerald-400/30 hover:border-emerald-400/60" : "hover:border-teal-300/40"}`}
    >
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone === "out" ? "bg-emerald-400/15 text-emerald-300" : "bg-teal-400/10 text-teal-300"}`}>
        <Icon name={f.icon} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-[15px] font-semibold text-fg">{f.title}</span>
        <span className="block truncate text-[13px] text-muted">{f.text}</span>
      </span>
    </div>
  );
}

function Hub({ label, sub, hubRef }: { label: string; sub: string; emblem?: string; hubRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={hubRef} className="relative grid h-[170px] w-[170px] place-items-center">
      <span className="absolute inset-0 animate-[spin-slow_18s_linear_infinite] rounded-full border-2 border-dashed border-emerald-400/30" />
      <span className="absolute -inset-3 rounded-full bg-emerald-500/20 blur-2xl" />
      <span className="absolute inset-0 rounded-full border border-emerald-400/40" style={{ animation: "pulse-ring 2.6s ease-out infinite" }} />
      <div className="relative grid h-[140px] w-[140px] place-items-center rounded-full bg-gradient-to-br from-emerald-400 via-emerald-600 to-teal-700 text-center shadow-[0_0_60px_-10px_rgba(34,197,94,.8),inset_0_2px_0_rgba(255,255,255,.35)]">
        <div className="w-[126px]">
          <p className="font-display text-[19px] font-bold leading-[1.1] text-white drop-shadow">{label}</p>
          {sub && (
            <>
              <span className="mx-auto my-2 block h-px w-10 bg-white/40" />
              <p className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.06em] text-white/90">{sub}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FlowDiagram({ inputs, outputs, label, sub, emblem }: { inputs: Feature[]; outputs: Feature[]; label: string; sub: string; emblem: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const ins = useRef<(HTMLDivElement | null)[]>([]);
  const outs = useRef<(HTMLDivElement | null)[]>([]);
  const [paths, setPaths] = useState<{ d: string; kind: "in" | "out" }[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const calc = () => {
      const W = el.getBoundingClientRect();
      const H = hub.current?.getBoundingClientRect();
      if (!H || window.innerWidth < 1024) return setPaths([]);
      const rel = (x: number, y: number) => ({ x: x - W.left, y: y - W.top });
      const hubL = rel(H.left + 14, H.top + H.height / 2);
      const hubR = rel(H.right - 14, H.top + H.height / 2);
      const p: { d: string; kind: "in" | "out" }[] = [];
      ins.current.forEach((n) => {
        if (!n) return;
        const r = n.getBoundingClientRect();
        p.push({ d: curve(rel(r.right, r.top + r.height / 2), hubL), kind: "in" });
      });
      outs.current.forEach((n) => {
        if (!n) return;
        const r = n.getBoundingClientRect();
        p.push({ d: curve(hubR, rel(r.left, r.top + r.height / 2)), kind: "out" });
      });
      setSize({ w: W.width, h: W.height });
      setPaths(p);
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(el);
    return () => ro.disconnect();
  }, [inputs.length, outputs.length]);

  return (
    <>
      {/* ---------- desktop: curved connectors ---------- */}
      <div ref={wrap} className="relative hidden grid-cols-[minmax(0,320px)_1fr_minmax(0,320px)] items-center gap-6 lg:grid">
        <svg className="pointer-events-none absolute inset-0 overflow-visible" width={size.w} height={size.h} aria-hidden>
          <defs>
            <linearGradient id="flow-in" x1="0" x2="1">
              <stop offset="0" stopColor="#2dd4bf" stopOpacity=".35" />
              <stop offset="1" stopColor="#4ade80" stopOpacity=".9" />
            </linearGradient>
          </defs>
          {paths.map((p, i) => (
            <g key={i}>
              {p.kind === "in" ? (
                <path d={p.d} fill="none" stroke="url(#flow-in)" strokeWidth="2" strokeDasharray="6 6" style={{ animation: "flow-dash 1.2s linear infinite" }} />
              ) : (
                <path d={p.d} fill="none" stroke="#22c55e" strokeOpacity=".75" strokeWidth="2.5" />
              )}
              <circle r={p.kind === "in" ? 4.5 : 5.5} fill={p.kind === "in" ? "#99f6e4" : "#4ade80"} style={{ filter: "drop-shadow(0 0 6px #4ade80)" }}>
                <animateMotion dur={p.kind === "in" ? "2.8s" : "2.2s"} begin={`${(i % 4) * 0.6}s`} repeatCount="indefinite" path={p.d} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
              </circle>
            </g>
          ))}
        </svg>
        <div className="relative space-y-5">
          {inputs.map((f, i) => (
            <Node key={i} f={f} tone="in" refCb={(el) => (ins.current[i] = el)} />
          ))}
        </div>
        <div className="relative flex justify-center">
          <Hub label={label} sub={sub} emblem={emblem} hubRef={hub} />
        </div>
        <div className="relative space-y-8">
          {outputs.map((f, i) => (
            <Node key={i} f={f} tone="out" refCb={(el) => (outs.current[i] = el)} />
          ))}
        </div>
      </div>

      {/* ---------- mobile / tablet: vertical flow ---------- */}
      <div className="flex flex-col items-center lg:hidden">
        <div className="grid w-full gap-3 sm:grid-cols-2">
          {inputs.map((f, i) => (
            <Node key={i} f={f} tone="in" />
          ))}
        </div>
        <Connector />
        <Hub label={label} sub={sub} emblem={emblem} />
        <Connector solid />
        <div className="grid w-full gap-3 sm:grid-cols-2">
          {outputs.map((f, i) => (
            <Node key={i} f={f} tone="out" />
          ))}
        </div>
      </div>
    </>
  );
}

function Connector({ solid }: { solid?: boolean }) {
  return (
    <div className="relative my-2 h-14 w-[2px]" aria-hidden>
      <div className={`absolute inset-0 ${solid ? "bg-emerald-500/70" : "bg-[repeating-linear-gradient(to_bottom,#2dd4bf_0_6px,transparent_6px_12px)] opacity-70"}`} />
      <span className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_10px_#4ade80]" style={{ animation: "flow-drop 1.6s linear infinite" }} />
    </div>
  );
}
