"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Adds `.in` to `.reveal` elements when they scroll into view; drives `.spotlight` cursor glow; injects custom head code. */
export default function Effects({ headCode }: { headCode?: string }) {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest?.(".spotlight") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    if (!headCode?.trim()) return;
    const tpl = document.createElement("template");
    tpl.innerHTML = headCode;
    const added: Element[] = [];
    tpl.content.childNodes.forEach((n) => {
      if (!(n instanceof Element)) return;
      let el: Element;
      if (n.tagName === "SCRIPT") {
        const s = document.createElement("script");
        Array.from(n.attributes).forEach((a) => s.setAttribute(a.name, a.value));
        s.text = n.textContent || "";
        el = s;
      } else el = n.cloneNode(true) as Element;
      el.setAttribute("data-abp-head", "1");
      document.head.appendChild(el);
      added.push(el);
    });
    return () => added.forEach((e) => e.remove());
  }, [headCode]);

  return null;
}
