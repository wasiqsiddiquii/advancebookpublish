"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Palette, PanelTop, Phone, Search, Home, Briefcase, Crown, FolderKanban, MessageSquareQuote, HelpCircle,
  Building2, BookOpenText, Info, Scale, Bot, Inbox, UserCog, ExternalLink, LogOut, Menu, X, AlertTriangle,
} from "lucide-react";
import { useAdmin } from "./AdminContext";

export const NAV = [
  { group: "Overview", items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }, { href: "/admin/leads", label: "Leads & Messages", icon: Inbox }] },
  {
    group: "Site settings",
    items: [
      { href: "/admin/branding", label: "Logo, Favicon & Branding", icon: Palette },
      { href: "/admin/header-footer", label: "Header & Footer", icon: PanelTop },
      { href: "/admin/contact", label: "Contact Details", icon: Phone },
      { href: "/admin/seo", label: "SEO & Analytics", icon: Search },
    ],
  },
  {
    group: "Content",
    items: [
      { href: "/admin/home", label: "Home Page", icon: Home },
      { href: "/admin/services", label: "Services", icon: Briefcase },
      { href: "/admin/authors", label: "Premium Authors", icon: Crown },
      { href: "/admin/portfolio", label: "Portfolio", icon: FolderKanban },
      { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
      { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
      { href: "/admin/sample-books", label: "Sample Books", icon: BookOpenText },
      { href: "/admin/brands", label: "Brand Slider", icon: Building2 },
      { href: "/admin/about", label: "About Page", icon: Info },
      { href: "/admin/legal", label: "Privacy & Terms", icon: Scale },
      { href: "/admin/chatbot", label: "AI Chatbot", icon: Bot },
    ],
  },
  { group: "Account", items: [{ href: "/admin/account", label: "Login & Password", icon: UserCog }] },
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { content, storageMode, vercel } = useAdmin();
  const [unread, setUnread] = useState(0);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    fetch("/api/admin/leads")
      .then((r) => r.json())
      .then((j) => setUnread((j.leads || []).filter((l: { read: boolean }) => !l.read).length))
      .catch(() => {});
  }, [pathname]);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    location.href = "/admin/login";
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/admin" className="flex items-center gap-3 px-5 py-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={content?.settings.logo || "/brand/logo.png"} alt="" className="h-10 w-auto" />
      </Link>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
        {NAV.map((g) => (
          <div key={g.group}>
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">{g.group}</p>
            <ul className="space-y-0.5">
              {g.items.map((it) => {
                const active = it.href === "/admin" ? pathname === "/admin" : pathname.startsWith(it.href);
                return (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] transition ${
                        active ? "bg-gradient-to-r from-emerald-400/15 to-transparent font-medium text-emerald-300" : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <it.icon className="h-4 w-4" />
                      <span className="flex-1">{it.label}</span>
                      {it.href === "/admin/leads" && unread > 0 && <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-bold text-[#03140a]">{unread}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="space-y-1 border-t border-white/[0.06] p-3">
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/[0.04] hover:text-white">
          <ExternalLink className="h-4 w-4" /> View website
        </a>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-red-500/10 hover:text-red-300">
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>
    </div>
  );

  return (
    <div data-theme="dark" className="min-h-screen bg-[#040b19] text-slate-200">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[270px] border-r border-white/[0.06] bg-[#050f22] lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[280px] border-r border-white/10 bg-[#050f22]">{sidebar}</aside>
        </div>
      )}
      <div className="lg:pl-[270px]">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-white/[0.06] bg-[#040b19]/85 px-4 backdrop-blur-xl md:px-8">
          <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 lg:hidden" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <p className="font-display font-semibold text-white">Admin Dashboard</p>
          <span className="ml-auto hidden rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400 sm:inline">
            Storage: {storageMode === "redis" ? "Upstash Redis" : "Local files"}
          </span>
          <a href="/" target="_blank" className="btn-sm">
            <ExternalLink className="h-3.5 w-3.5" /> <span className="hidden sm:inline">View site</span>
          </a>
        </header>
        {vercel && storageMode === "file" && (
          <div className="mx-4 mt-4 flex items-start gap-3 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200 md:mx-8">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            You&apos;re on Vercel without a database: changes can&apos;t be saved. Add the UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN environment variables (see README).
          </div>
        )}
        <main className="px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
