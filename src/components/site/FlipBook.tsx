"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, BookOpen, BookX, Hand } from "lucide-react";
import type { SampleBook } from "@/lib/types";

type Face =
  | { kind: "cover" }
  | { kind: "title" }
  | { kind: "page"; title: string; text: string; image: string; n: number }
  | { kind: "end" }
  | { kind: "back" }
  | { kind: "blank" };

function shade(hex: string, amt: number) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt)));
  return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

function Paper({ children, side }: { children: React.ReactNode; side: "front" | "back" }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#fbf7ee] text-[#2b2a27]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(120,100,60,.08))]" />
      <div
        className={`pointer-events-none absolute inset-y-0 w-[14%] ${side === "front" ? "left-0 bg-gradient-to-r" : "right-0 bg-gradient-to-l"} from-black/15 via-black/[0.04] to-transparent`}
      />
      {children}
    </div>
  );
}

function FaceView({ face, book, side, emblem, total }: { face: Face; book: SampleBook; side: "front" | "back"; emblem: string; total: number }) {
  const c = book.coverColor || "#0f3d2e";
  if (face.kind === "cover") {
    return (
      <div className="absolute inset-0 overflow-hidden rounded-r-[6px]" style={{ background: `linear-gradient(155deg, ${shade(c, 28)} 0%, ${c} 45%, ${shade(c, -30)} 100%)` }}>
        {book.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={book.coverImage} alt={book.title} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
        ) : (
          <>
            <div className="absolute inset-[6%] rounded border border-[#e8d9a8]/50" />
            <div className="absolute inset-[7.5%] rounded border border-[#e8d9a8]/20" />
            <div className="absolute inset-0 flex flex-col items-center justify-between px-[12%] py-[16%] text-center">
              <p className="text-[calc(var(--s)*11px)] uppercase tracking-[0.35em] text-[#e8d9a8]/80">{book.genre}</p>
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={emblem} alt="" className="mx-auto mb-[8%] h-[calc(var(--s)*86px)] w-[calc(var(--s)*86px)] rounded-xl object-cover opacity-90 mix-blend-luminosity" draggable={false} />
                <h3 className="font-serif text-[calc(var(--s)*38px)] font-bold leading-[1.05] text-[#f6ecd0]">{book.title}</h3>
                <div className="mx-auto my-[6%] h-px w-1/3 bg-gradient-to-r from-transparent via-[#e8d9a8] to-transparent" />
                <p className="font-serif text-[calc(var(--s)*14px)] italic text-[#e8d9a8]/90">{book.subtitle}</p>
              </div>
              <p className="text-[calc(var(--s)*12px)] uppercase tracking-[0.3em] text-[#f6ecd0]">{book.author}</p>
            </div>
          </>
        )}
        <div className="absolute inset-y-0 left-0 w-[5%] bg-gradient-to-r from-black/40 to-transparent" />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgba(255,255,255,.14)_50%,transparent_60%)]" />
      </div>
    );
  }
  if (face.kind === "back") {
    return (
      <div className="absolute inset-0 overflow-hidden rounded-l-[6px]" style={{ background: `linear-gradient(205deg, ${shade(c, 20)} 0%, ${c} 50%, ${shade(c, -34)} 100%)` }}>
        <div className="absolute inset-[6%] rounded border border-[#e8d9a8]/40" />
        <div className="absolute inset-0 flex flex-col justify-between px-[13%] py-[16%]">
          <p className="font-serif text-[calc(var(--s)*17px)] italic leading-relaxed text-[#f6ecd0]">“{book.backText}”</p>
          <div className="flex items-end justify-between">
            <p className="text-[calc(var(--s)*10px)] uppercase tracking-[0.25em] text-[#e8d9a8]/80">Advance Book Publish</p>
            <div className="flex h-[calc(var(--s)*44px)] items-end gap-[1.5px] rounded bg-white px-[calc(var(--s)*8px)] pb-[calc(var(--s)*6px)] pt-[calc(var(--s)*6px)]">
              {"1011010011101011001101101".split("").map((b, i) => (
                <span key={i} className="h-full bg-black" style={{ width: b === "1" ? 2 : 1 }} />
              ))}
            </div>
          </div>
        </div>
        <div className="absolute inset-y-0 right-0 w-[5%] bg-gradient-to-l from-black/40 to-transparent" />
      </div>
    );
  }
  if (face.kind === "blank") return <Paper side={side}>{null}</Paper>;
  if (face.kind === "title") {
    return (
      <Paper side={side}>
        <div className="flex h-full flex-col items-center justify-center px-[14%] text-center">
          <p className="text-[calc(var(--s)*10px)] uppercase tracking-[0.4em] text-[#9a8456]">Sample Edition</p>
          <h3 className="mt-[8%] font-serif text-[calc(var(--s)*30px)] font-bold leading-tight">{book.title}</h3>
          <p className="mt-[4%] font-serif text-[calc(var(--s)*14px)] italic text-[#6b6455]">{book.subtitle}</p>
          <div className="my-[10%] text-[calc(var(--s)*18px)] text-[#9a8456]">❦</div>
          <p className="text-[calc(var(--s)*12px)] uppercase tracking-[0.3em]">{book.author}</p>
        </div>
      </Paper>
    );
  }
  if (face.kind === "end") {
    return (
      <Paper side={side}>
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="font-serif text-[calc(var(--s)*22px)] italic text-[#6b6455]">— End of sample —</p>
          <p className="mt-4 text-[calc(var(--s)*18px)] text-[#9a8456]">❦</p>
        </div>
      </Paper>
    );
  }
  const paras = face.text.split(/\n\n+/).filter(Boolean);
  return (
    <Paper side={side}>
      <div className="flex h-full flex-col px-[11%] pb-[8%] pt-[11%]">
        {face.title && (
          <h4 className="mb-[6%] text-center font-serif text-[calc(var(--s)*19px)] font-bold tracking-wide text-[#1f1d19]">
            {face.title}
            <span className="mx-auto mt-[calc(var(--s)*8px)] block h-px w-10 bg-[#c2ae7c]" />
          </h4>
        )}
        {face.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={face.image} alt="" className="mb-[5%] max-h-[55%] w-full rounded object-cover" draggable={false} />
        )}
        <div className="flex-1 overflow-hidden font-serif text-[calc(var(--s)*14.5px)] leading-[1.62] text-[#2b2a27]">
          {paras.map((t, i) => (
            <p key={i} className={`mb-[0.8em] whitespace-pre-line ${i === 0 && face.title ? "first-letter:float-left first-letter:mr-1 first-letter:font-bold first-letter:text-[2.6em] first-letter:leading-[0.9] first-letter:text-[#0f5132]" : "indent-[1.4em]"}`}>
              {t}
            </p>
          ))}
        </div>
        <p className="mt-[3%] text-center font-serif text-[calc(var(--s)*11px)] text-[#9a8456]">
          {face.n} <span className="opacity-50">/ {total}</span>
        </p>
      </div>
    </Paper>
  );
}

export default function FlipBook({ book, emblem }: { book: SampleBook; emblem: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [cw, setCw] = useState(900);
  const [flipped, setFlipped] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setCw(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => setFlipped(0), [book.id]);

  const single = cw < 720;
  const W = single ? Math.min(420, cw - 8) : Math.min(440, Math.floor(cw / 2) - 12);
  const H = Math.round(W * 1.42);
  const scale = W / 420;

  const faces = useMemo<Face[]>(() => {
    const pages: Face[] = book.pages.map((p, i) => ({ kind: "page", title: p.title, text: p.text, image: p.image, n: i + 1 }));
    const f: Face[] = [{ kind: "cover" }, { kind: "title" }, ...pages];
    if (!single) {
      if (f.length % 2 === 0) f.push({ kind: "end" });
      f.push({ kind: "back" });
    } else {
      f.push({ kind: "end" }, { kind: "back" });
    }
    return f;
  }, [book, single]);

  const leaves = single ? faces.map((fr) => ({ front: fr, back: { kind: "blank" } as Face })) : Array.from({ length: faces.length / 2 }, (_, i) => ({ front: faces[2 * i], back: faces[2 * i + 1] }));
  const L = leaves.length;
  const maxFlip = single ? L - 1 : L;

  const next = useCallback(() => setFlipped((f) => Math.min(maxFlip, f + 1)), [maxFlip]);
  const prev = useCallback(() => setFlipped((f) => Math.max(0, f - 1)), []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea")) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [next, prev]);

  /* ---------- drag-to-flip (mouse, pen & touch) ---------- */
  const [drag, setDrag] = useState<{ leaf: number; angle: number; dir: 1 | -1 } | null>(null);
  const [hover, setHover] = useState<0 | 1 | -1>(0);
  const ptr = useRef<{ x: number; y: number; side: 1 | -1; moved: boolean; dir: 0 | 1 | -1; id: number } | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  const sideOf = (clientX: number): 1 | -1 => {
    const r = bookRef.current!.getBoundingClientRect();
    return clientX >= r.left + r.width / 2 ? 1 : -1;
  };
  const canFwd = flipped < maxFlip;
  const canBack = flipped > 0;

  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    // in spread mode the visible page under the pointer decides; when closed only the cover (right) is there, at the end only the back cover (left)
    let side: 1 | -1 = single ? sideOf(e.clientX) : sideOf(e.clientX);
    if (!single && flipped === 0) side = 1;
    if (!single && flipped === maxFlip) side = -1;
    ptr.current = { x: e.clientX, y: e.clientY, side, moved: false, dir: 0, id: e.pointerId };
  };
  const onMove = (e: React.PointerEvent) => {
    const p = ptr.current;
    if (!p) {
      if (!single && e.pointerType === "mouse") {
        let side = sideOf(e.clientX);
        if (flipped === 0) side = 1;
        if (flipped === maxFlip) side = -1;
        setHover(side === 1 ? (canFwd ? 1 : 0) : canBack ? -1 : 0);
      }
      return;
    }
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    if (!p.moved) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(dy) > Math.abs(dx) && e.pointerType !== "mouse") {
        ptr.current = null; // vertical scroll on touch
        return;
      }
      p.moved = true;
      p.dir = single ? (dx < 0 ? 1 : -1) : p.side;
      if ((p.dir === 1 && !canFwd) || (p.dir === -1 && !canBack)) {
        ptr.current = null;
        return;
      }
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } catch {}
      setHover(0);
    }
    const span = single ? W : W * 1.6;
    const t = Math.max(0, Math.min(1, (p.dir === 1 ? -dx : dx) / span));
    const angle = p.dir === 1 ? -180 * t : -180 + 180 * t;
    setDrag({ leaf: p.dir === 1 ? flipped : flipped - 1, angle, dir: p.dir as 1 | -1 });
  };
  const onUp = (e: React.PointerEvent) => {
    const p = ptr.current;
    ptr.current = null;
    if (!p) return;
    if (!p.moved) {
      // simple click / tap
      const side = single ? sideOf(e.clientX) : p.side;
      if (side === 1) next();
      else prev();
      return;
    }
    const d = drag;
    setDrag(null);
    if (!d) return;
    if (d.dir === 1 && d.angle < -55) next();
    if (d.dir === -1 && d.angle > -125) prev();
  };

  const closed = flipped === 0;
  const atEnd = flipped === maxFlip;
  const shift = single ? 0 : closed ? -W / 2 : atEnd ? W / 2 : 0;
  const total = book.pages.length;

  let label = "Cover";
  if (single) {
    const f = faces[flipped];
    label = f.kind === "page" ? `Page ${f.n} of ${total}` : f.kind === "back" ? "Back cover" : f.kind === "title" ? "Title page" : f.kind === "end" ? "End" : "Cover";
  } else if (atEnd) label = "Back cover";
  else if (!closed) {
    const l = faces[2 * flipped - 1];
    const r = faces[2 * flipped];
    const n = [l, r].filter((x): x is Extract<Face, { kind: "page" }> => x?.kind === "page").map((x) => x.n);
    label = n.length ? `Pages ${n.join("–")} of ${total}` : "Title page";
  }

  return (
    <div ref={wrap} className="w-full select-none">
      <div className="relative mx-auto" style={{ width: single ? W : W * 2, height: H, perspective: 2400, ["--s" as string]: String(scale) }}>
        {/* floor shadow */}
        <div
          className="absolute -bottom-6 left-1/2 h-10 -translate-x-1/2 rounded-[50%] bg-black/40 blur-xl transition-all duration-700"
          style={{ width: closed || atEnd || single ? W * 0.9 : W * 1.9, transform: `translateX(calc(-50% + ${shift}px))` }}
        />
        <div
          ref={bookRef}
          className={`absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.645,.045,.355,1)] ${drag ? "cursor-grabbing" : "cursor-grab"}`}
          style={{ transform: `translateX(${shift}px)`, transformStyle: "preserve-3d", touchAction: "pan-y" }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={() => {
            ptr.current = null;
            setDrag(null);
          }}
          onPointerLeave={() => !ptr.current && setHover(0)}
          onDragStart={(e) => e.preventDefault()}
        >
          {/* single book shadow */}
          <div
            className="pointer-events-none absolute top-0 rounded-md shadow-[0_30px_60px_-25px_rgba(0,0,0,.75)] transition-all duration-[900ms]"
            style={{ height: H, width: single || closed || atEnd ? W : W * 2, left: single ? 0 : closed ? W : 0 }}
          />
          {leaves.map((leaf, i) => {
            const isFlipped = i < flipped;
            const dragging = drag?.leaf === i;
            const peel = !drag && ((hover === 1 && i === flipped) || (hover === -1 && i === flipped - 1));
            const angle = dragging ? drag!.angle : peel ? (isFlipped ? -166 : -14) : isFlipped ? -180 : 0;
            const shadeAmt = Math.sin((Math.abs(angle) * Math.PI) / 180) * 0.35;
            return (
              <div
                key={book.id + i}
                className="absolute top-0 ease-[cubic-bezier(.645,.045,.355,1)]"
                style={{
                  left: single ? 0 : W,
                  width: W,
                  height: H,
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${angle}deg)`,
                  zIndex: dragging ? L + 5 : isFlipped ? i + 1 : L - i,
                  opacity: single && isFlipped && !dragging ? 0 : 1,
                  transitionProperty: "transform, opacity",
                  transitionDuration: dragging ? "0ms, 0ms" : peel ? "350ms, 0ms" : "900ms, 0ms",
                  transitionDelay: single && isFlipped && !dragging ? "0ms, 450ms" : "0ms, 0ms",
                  ["--shade" as string]: String(shadeAmt),
                }}
              >
                <div className="absolute inset-0 rounded-r-[6px]" style={{ backfaceVisibility: "hidden" }}>
                  <FaceView face={leaf.front} book={book} side="front" emblem={emblem} total={total} />
                  <div className="pointer-events-none absolute inset-0 rounded-r-[6px] bg-gradient-to-l from-black to-transparent" style={{ opacity: "var(--shade)" }} />
                </div>
                <div className="absolute inset-0 rounded-l-[6px]" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                  <FaceView face={leaf.back} book={book} side="back" emblem={emblem} total={total} />
                  <div className="pointer-events-none absolute inset-0 rounded-l-[6px] bg-gradient-to-r from-black to-transparent" style={{ opacity: "var(--shade)" }} />
                </div>
              </div>
            );
          })}
          {/* page-block thickness when open */}
          {!single && !closed && !atEnd && <div className="pointer-events-none absolute top-0 h-full w-px bg-black/20" style={{ left: W, zIndex: L + 2 }} />}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
        <button onClick={prev} disabled={closed} className="grid h-12 w-12 place-items-center rounded-full border border-fg/15 bg-fg/5 text-fg transition hover:border-emerald-400 disabled:opacity-30" aria-label="Previous page">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="min-w-[150px] text-center font-display text-sm text-fg-2">{label}</span>
        <button onClick={next} disabled={atEnd} className="grid h-12 w-12 place-items-center rounded-full border border-fg/15 bg-fg/5 text-fg transition hover:border-emerald-400 disabled:opacity-30" aria-label="Next page">
          <ChevronRight className="h-5 w-5" />
        </button>
        <span className="mx-1 hidden h-6 w-px bg-fg/10 sm:block" />
        {closed ? (
          <button onClick={() => setFlipped(1)} className="btn-primary !py-2.5">
            <BookOpen className="h-4 w-4" /> Open book
          </button>
        ) : (
          <button onClick={() => setFlipped(0)} className="btn-ghost !py-2.5">
            <BookX className="h-4 w-4" /> Close book
          </button>
        )}
      </div>
      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-2">
        <Hand className="h-3.5 w-3.5" /> Grab a page with your mouse (or finger) and drag it to turn — or click, or use ← → keys
      </p>
    </div>
  );
}
