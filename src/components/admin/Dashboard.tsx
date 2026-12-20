"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Briefcase, Crown, FolderKanban, HelpCircle, Inbox, MessageSquareQuote, ArrowRight, Mail, Palette, Search, Phone, Bot } from "lucide-react";
import { useAdmin } from "./AdminContext";
import { Loading, PageTitle, Panel } from "./ui";
import type { Lead } from "@/lib/types";

export default function Dashboard() {
  const { content } = useAdmin();
  const [leads, setLeads] = useState<Lead[]>([]);
  useEffect(() => {
    fetch("/api/admin/leads")
      .then((r) => r.json())
      .then((j) => setLeads(j.leads || []));
  }, []);
  if (!content) return <Loading />;
  const stats = [
    { label: "Unread leads", value: leads.filter((l) => !l.read).length, icon: Inbox, href: "/admin/leads" },
    { label: "Services", value: content.services.length, icon: Briefcase, href: "/admin/services" },
    { label: "Premium authors", value: content.authors.length, icon: Crown, href: "/admin/authors" },
    { label: "Portfolio items", value: content.portfolio.length, icon: FolderKanban, href: "/admin/portfolio" },
    { label: "Testimonials", value: content.testimonials.length, icon: MessageSquareQuote, href: "/admin/testimonials" },
    { label: "FAQs", value: content.faqs.length, icon: HelpCircle, href: "/admin/faqs" },
  ];
  const quick = [
    { label: "Change logo & favicon", href: "/admin/branding", icon: Palette },
    { label: "Update phone & email", href: "/admin/contact", icon: Phone },
    { label: "Edit SEO titles", href: "/admin/seo", icon: Search },
    { label: "Train the chatbot", href: "/admin/chatbot", icon: Bot },
  ];
  return (
    <div>
      <PageTitle title={`Welcome back 👋`} desc={`Manage everything on ${content.settings.siteName} — content, SEO, branding and leads.`} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#071328] p-5 transition hover:border-emerald-400/40">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300">
              <s.icon className="h-5 w-5" />
            </span>
            <span className="flex-1">
              <span className="block font-display text-3xl font-bold text-white">{s.value}</span>
              <span className="text-sm text-slate-400">{s.label}</span>
            </span>
            <ArrowRight className="h-4 w-4 text-slate-600 transition group-hover:translate-x-1 group-hover:text-emerald-300" />
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="Latest leads" right={<Link href="/admin/leads" className="btn-sm">View all</Link>}>
          {leads.length === 0 ? (
            <p className="py-8 text-center text-slate-500">No leads yet. Contact-form and chatbot enquiries will appear here.</p>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {leads.slice(0, 6).map((l) => (
                <li key={l.id} className="flex items-center gap-4 py-3">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${l.read ? "bg-slate-600" : "bg-emerald-400"}`} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-white">{l.name}</span>
                    <span className="block truncate text-sm text-slate-400">
                      {l.email} · {l.service || l.source}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs text-slate-500">{new Date(l.createdAt).toLocaleDateString()}</span>
                  <a href={`mailto:${l.email}`} className="btn-sm">
                    <Mail className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Quick actions">
          <div className="grid gap-2">
            {quick.map((q) => (
              <Link key={q.href} href={q.href} className="flex items-center gap-3 rounded-xl border border-white/[0.06] px-4 py-3 text-slate-300 transition hover:border-emerald-400/40 hover:text-white">
                <q.icon className="h-4 w-4 text-emerald-400" /> {q.label}
                <ArrowRight className="ml-auto h-4 w-4 text-slate-600" />
              </Link>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
