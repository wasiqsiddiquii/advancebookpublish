"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, Menu, Phone, X, ArrowRight, Sun, Moon } from "lucide-react";
import type { Contact, NavItem, Settings } from "@/lib/types";

export function Logo({ settings, className = "", style }: { settings: Settings; className?: string; style?: React.CSSProperties }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={settings.logo} alt={settings.siteName} style={style} className={`w-auto light:hidden ${className}`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={settings.logoLight || settings.logo} alt={settings.siteName} style={style} className={`hidden w-auto light:block ${className}`} />
    </>
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<string>("dark");
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "dark");
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("abp-theme", next);
    } catch {}
    setTheme(next);
  };
  return (
    <button
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
      className={`relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full border border-fg/10 bg-fg/5 text-fg transition hover:border-emerald-400/50 ${className}`}
    >
      <Sun className={`absolute h-[18px] w-[18px] transition-all duration-500 ${theme === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`} />
      <Moon className={`absolute h-[18px] w-[18px] transition-all duration-500 ${theme === "light" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"}`} />
    </button>
  );
}

export default function Header({ settings, nav, contact }: { settings: Settings; nav: NavItem[]; contact: Contact }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string[]>([]);
  const [ann, setAnn] = useState(settings.announcement.enabled);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setOpen(false);
    setSub([]);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  useEffect(() => {
    try {
      if (sessionStorage.getItem("abp-ann-closed") === "1") setAnn(false);
    } catch {}
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && (pathname === href || pathname.startsWith(href + "/")));
  const anyActive = (n: NavItem): boolean => isActive(n.href) || !!n.children?.some(anyActive);
  const toggleSub = (k: string) => setSub((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]));

  return (
    <>
      {ann && (
        <div className="relative z-50 border-b border-fg/5 bg-bg-2 text-[13px]">
          <div className="container-x flex h-10 items-center justify-center gap-3 pr-10">
            {settings.announcement.badge && (
              <span className="hidden rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300 sm:inline-flex sm:items-center sm:gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {settings.announcement.badge}
              </span>
            )}
            <p className="truncate text-fg-2">{settings.announcement.text}</p>
            {settings.announcement.linkText && (
              <Link href={settings.announcement.linkHref || "/contact-us"} className="hidden shrink-0 items-center gap-1 font-semibold text-fg hover:text-emerald-300 sm:inline-flex">
                {settings.announcement.linkText} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
          <button
            aria-label="Dismiss announcement"
            onClick={() => {
              setAnn(false);
              try {
                sessionStorage.setItem("abp-ann-closed", "1");
              } catch {}
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-fg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? "border-b border-fg/[0.07] bg-bg/80 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <nav className="container-x flex h-[78px] items-center justify-between gap-4" aria-label="Main">
          <Link href="/" className="flex shrink-0 items-center" aria-label={`${settings.siteName} home`}>
            <Logo settings={settings} style={{ height: settings.logoHeight || 52 }} />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) =>
              item.children?.length ? (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href || "#"}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-[15px] transition-colors hover:text-fg ${anyActive(item) ? "text-fg" : "text-fg-2"}`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className={`card bg-surface/95 p-2 shadow-2xl ${item.children.some((c) => c.children?.length) ? "flex w-[580px] gap-2" : "w-64"}`}>
                      <div className="flex-1">
                        {item.children.filter((c) => !c.children?.length).map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors hover:bg-emerald-400/10 hover:text-fg ${isActive(c.href) ? "text-emerald-300" : "text-fg-2"}`}
                          >
                            {c.label}
                            <ArrowRight className="h-3.5 w-3.5 opacity-50" />
                          </Link>
                        ))}
                      </div>
                      {item.children.filter((c) => c.children?.length).map((c) => (
                        <div key={c.label} className="flex-1 rounded-xl bg-fg/[0.035] p-2">
                          <Link href={c.href} className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold transition hover:bg-emerald-400/10 ${isActive(c.href) ? "text-emerald-300" : "text-fg"}`}>
                            {c.label}
                            <ArrowRight className="h-3.5 w-3.5 opacity-50" />
                          </Link>
                          {c.children!.map((g) => (
                            <Link key={g.href} href={g.href} className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-[13.5px] transition hover:bg-emerald-400/10 hover:text-fg ${isActive(g.href) ? "text-emerald-300" : "text-muted"}`}>
                              <ChevronRight className="h-3 w-3 text-emerald-400" /> {g.label}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-[15px] transition-colors hover:text-fg ${isActive(item.href) ? "text-fg" : "text-fg-2"}`}
                  >
                    {item.label}
                    {isActive(item.href) && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />}
                  </Link>
                </li>
              )
            )}
          </ul>

          <div className="flex items-center gap-2.5">
            {settings.showThemeToggle && <ThemeToggle />}
            <Link href={settings.headerCta.href} className="btn-primary hidden !px-5 !py-2.5 text-sm sm:inline-flex">
              {settings.headerCta.label}
            </Link>
            <button onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-fg/10 bg-fg/5 text-fg lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* mobile drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${open ? "" : "pointer-events-none"}`}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
        <aside className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col border-l border-fg/10 bg-surface p-6 transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="mb-6 flex items-center justify-between">
            <Logo settings={settings} className="h-11" />
            <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-fg/5 text-fg" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <ul className="-mx-2 flex-1 space-y-1 overflow-y-auto">
            {nav.map((item) => (
              <MobileItem key={item.label} item={item} depth={0} sub={sub} toggle={toggleSub} isActive={isActive} />
            ))}
          </ul>
          <div className="mt-6 space-y-3 border-t border-fg/10 pt-6">
            {contact.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 text-sm text-fg-2">
                <Phone className="h-4 w-4 text-emerald-400" /> {p}
              </a>
            ))}
            <Link href={settings.headerCta.href} className="btn-primary w-full">
              {settings.headerCta.label}
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}

function MobileItem({ item, depth, sub, toggle, isActive }: { item: NavItem; depth: number; sub: string[]; toggle: (k: string) => void; isActive: (h: string) => boolean }) {
  const key = depth + item.label;
  const pad = depth === 0 ? "px-3" : depth === 1 ? "pl-6 pr-3" : "pl-10 pr-3";
  const size = depth === 0 ? "py-3" : "py-2.5 text-sm";
  if (!item.children?.length) {
    return (
      <li>
        <Link href={item.href} className={`block rounded-xl ${pad} ${size} ${isActive(item.href) ? "bg-emerald-400/10 text-emerald-300" : depth ? "text-muted" : "text-fg-2"}`}>
          {item.label}
        </Link>
      </li>
    );
  }
  const isOpen = sub.includes(key);
  return (
    <li>
      <button onClick={() => toggle(key)} className={`flex w-full items-center justify-between rounded-xl ${pad} ${size} text-left ${depth ? "text-fg-2" : "text-fg-2"}`}>
        {item.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <ul className="overflow-hidden">
          {!item.href.includes("#") && item.href !== "/" && <MobileItem item={{ label: `All ${item.label}`, href: item.href }} depth={depth + 1} sub={sub} toggle={toggle} isActive={isActive} />}
          {item.children.map((c) => (
            <MobileItem key={c.label} item={c} depth={depth + 1} sub={sub} toggle={toggle} isActive={isActive} />
          ))}
        </ul>
      </div>
    </li>
  );
}
