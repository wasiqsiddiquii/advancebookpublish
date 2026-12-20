"use client";

import { useEffect, useState } from "react";
import { Download, Mail, Phone, Trash2, CheckCheck, Loader2 } from "lucide-react";
import { BrandingEditor, ContactEditor, HeaderFooterEditor, SeoEditor } from "./site";
import { SampleBooksEditor } from "./books";
import { AboutEditor, AuthorsEditor, BrandsEditor, ChatbotEditor, FaqsEditor, HomeEditor, LegalEditor, PortfolioEditor, ServicesEditor, TestimonialsEditor } from "./content";
import { Field, Grid, PageTitle, Panel, Text } from "../ui";
import { useAdmin } from "../AdminContext";
import type { Lead } from "@/lib/types";

const MAP: Record<string, () => React.ReactNode> = {
  branding: BrandingEditor,
  "header-footer": HeaderFooterEditor,
  contact: ContactEditor,
  seo: SeoEditor,
  home: HomeEditor,
  services: ServicesEditor,
  authors: AuthorsEditor,
  portfolio: PortfolioEditor,
  testimonials: TestimonialsEditor,
  faqs: FaqsEditor,
  brands: BrandsEditor,
  "sample-books": SampleBooksEditor,
  about: AboutEditor,
  legal: LegalEditor,
  chatbot: ChatbotEditor,
  leads: LeadsPage,
  account: AccountPage,
};



export default function SectionEditor({ section }: { section: string }) {
  const C = MAP[section];
  return <C />;
}

/* ---------------- Leads ---------------- */
function LeadsPage() {
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const load = () =>
    fetch("/api/admin/leads")
      .then((r) => r.json())
      .then((j) => setLeads(j.leads || []));
  useEffect(() => {
    load();
  }, []);
  const patch = async (body: object) => {
    await fetch("/api/admin/leads", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    load();
  };
  const del = async (id: string) => {
    if (!confirm("Delete this lead permanently?")) return;
    await fetch("/api/admin/leads", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };
  const exportCsv = () => {
    if (!leads) return;
    const rows = [["Date", "Name", "Email", "Phone", "Service", "Source", "Message"], ...leads.map((l) => [l.createdAt, l.name, l.email, l.phone, l.service, l.source, l.message])];
    const csv = rows.map((r) => r.map((c) => `"${String(c || "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };
  if (!leads)
    return (
      <div className="grid h-64 place-items-center">
        <Loader2 className="h-7 w-7 animate-spin text-emerald-400" />
      </div>
    );
  const shown = leads.filter((l) => !q || JSON.stringify(l).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageTitle title="Leads & Messages" desc="Submissions from contact forms, service-page quote forms and the AI chatbot.">
        <button onClick={() => patch({ all: true, read: true })} className="btn-sm">
          <CheckCheck className="h-3.5 w-3.5" /> Mark all read
        </button>
        <button onClick={exportCsv} className="btn-sm">
          <Download className="h-3.5 w-3.5" /> Export CSV
        </button>
      </PageTitle>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search leads…" className="mb-4 w-full max-w-sm rounded-lg border border-white/10 bg-[#0a1830] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400/60" />
      {shown.length === 0 ? (
        <Panel>
          <p className="py-10 text-center text-slate-500">No leads yet.</p>
        </Panel>
      ) : (
        <div className="space-y-2">
          {shown.map((l) => (
            <div key={l.id} className={`rounded-xl border ${l.read ? "border-white/[0.06] bg-[#071328]" : "border-emerald-400/30 bg-emerald-400/[0.04]"}`}>
              <button
                className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4 text-left"
                onClick={() => {
                  setOpen(open === l.id ? null : l.id);
                  if (!l.read) patch({ id: l.id, read: true });
                }}
              >
                <span className={`h-2 w-2 rounded-full ${l.read ? "bg-slate-600" : "bg-emerald-400"}`} />
                <span className="font-medium text-white">{l.name}</span>
                <span className="text-sm text-slate-400">{l.email}</span>
                {l.service && <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-slate-300">{l.service}</span>}
                <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-xs text-emerald-300">{l.source}</span>
                <span className="ml-auto text-xs text-slate-500">{new Date(l.createdAt).toLocaleString()}</span>
              </button>
              {open === l.id && (
                <div className="border-t border-white/[0.06] px-5 py-4">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-300">{l.message || <em className="text-slate-500">No message</em>}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={`mailto:${l.email}`} className="btn-sm">
                      <Mail className="h-3.5 w-3.5" /> Reply by email
                    </a>
                    {l.phone && (
                      <a href={`tel:${l.phone}`} className="btn-sm">
                        <Phone className="h-3.5 w-3.5" /> {l.phone}
                      </a>
                    )}
                    <button onClick={() => patch({ id: l.id, read: false })} className="btn-sm">
                      Mark unread
                    </button>
                    <button onClick={() => del(l.id)} className="btn-sm hover:!border-red-400/50 hover:!text-red-300">
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/* ---------------- Account ---------------- */
function AccountPage() {
  const { toast } = useAdmin();
  const [email, setEmail] = useState("");
  const [cur, setCur] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    fetch("/api/admin/account")
      .then((r) => r.json())
      .then((j) => setEmail(j.email || ""));
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (pw !== pw2) return toast("New passwords don't match", "err");
    setBusy(true);
    const res = await fetch("/api/admin/account", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, currentPassword: cur, newPassword: pw }) });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return toast(j.error || "Failed", "err");
    toast("Login details updated");
    setCur("");
    setPw("");
    setPw2("");
  }
  return (
    <>
      <PageTitle title="Login & Password" desc="Change the email and password used to sign in to this dashboard." />
      <Panel>
        <form onSubmit={submit} className="max-w-xl space-y-4">
          <Field label="Admin email">
            <Text value={email} onChange={setEmail} type="email" />
          </Field>
          <Field label="Current password">
            <Text value={cur} onChange={setCur} type="password" />
          </Field>
          <Grid>
            <Field label="New password" hint="At least 8 characters">
              <Text value={pw} onChange={setPw} type="password" />
            </Field>
            <Field label="Confirm new password">
              <Text value={pw2} onChange={setPw2} type="password" />
            </Field>
          </Grid>
          <button disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 px-5 py-2.5 text-sm font-semibold text-[#03140a]">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />} Update login
          </button>
        </form>
      </Panel>
    </>
  );
}
