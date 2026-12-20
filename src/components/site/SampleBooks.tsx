"use client";

import { useState } from "react";
import type { SampleBook } from "@/lib/types";
import FlipBook from "./FlipBook";

function shade(hex: string, amt: number) {
  const n = parseInt((hex || "#0f3d2e").replace("#", ""), 16);
  const f = (v: number) => Math.max(0, Math.min(255, v + amt));
  return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

export default function SampleBooks({ books, emblem }: { books: SampleBook[]; emblem: string }) {
  const list = books.filter((b) => b.published);
  const [active, setActive] = useState(list[0]?.id);
  const book = list.find((b) => b.id === active) || list[0];
  if (!book) return <p className="py-20 text-center text-muted">Sample books are coming soon.</p>;
  return (
    <>
      {list.length > 1 && (
        <div className="mb-14 flex flex-wrap items-end justify-center gap-6 sm:gap-10">
          {list.map((b) => {
            const on = b.id === book.id;
            return (
              <button key={b.id} onClick={() => setActive(b.id)} className="group flex flex-col items-center gap-4" aria-pressed={on}>
                <span
                  className={`relative block h-[150px] w-[104px] overflow-hidden rounded-r-md rounded-l-sm shadow-[12px_16px_30px_-10px_rgba(0,0,0,.6)] transition duration-500 sm:h-[180px] sm:w-[125px] ${on ? "-translate-y-2 ring-2 ring-emerald-400 ring-offset-4 ring-offset-bg" : "opacity-70 group-hover:-translate-y-1 group-hover:opacity-100"}`}
                  style={{ background: `linear-gradient(155deg, ${shade(b.coverColor, 28)}, ${b.coverColor} 45%, ${shade(b.coverColor, -30)})`, transform: `perspective(600px) rotateY(${on ? -8 : -18}deg)` }}
                >
                  {b.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={b.coverImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  ) : (
                    <span className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
                      <span className="font-serif text-[15px] font-bold leading-tight text-[#f6ecd0] sm:text-[17px]">{b.title}</span>
                      <span className="mt-2 text-[8px] uppercase tracking-[0.25em] text-[#e8d9a8]/80">{b.genre}</span>
                    </span>
                  )}
                  <span className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/40 to-transparent" />
                </span>
                <span className={`max-w-[140px] text-center text-sm ${on ? "font-semibold text-fg" : "text-muted"}`}>{b.title}</span>
              </button>
            );
          })}
        </div>
      )}
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="eyebrow">{book.genre}</span>
        <h2 className="mt-4 font-display text-3xl font-bold text-fg md:text-4xl">{book.title}</h2>
        <p className="mt-3 text-muted">{book.description}</p>
      </div>
      <div className="relative rounded-[2rem] border border-fg/[0.07] bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,.10),transparent_65%)] px-3 py-14 sm:px-8 md:py-20">
        <FlipBook book={book} emblem={emblem} />
      </div>
    </>
  );
}
