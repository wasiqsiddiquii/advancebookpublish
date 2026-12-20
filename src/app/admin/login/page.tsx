"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2, Lock, Mail } from "lucide-react";

function LoginForm() {
  const sp = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setErr(j.error || "Login failed");
    const next = sp.get("next");
    location.href = next && next.startsWith("/admin") ? next : "/admin";
  }
  const field = "w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-11 pr-4 text-white placeholder:text-slate-500 outline-none focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10";
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="relative">
        <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={field} autoComplete="username" />
      </div>
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className={field} autoComplete="current-password" />
      </div>
      {err && <p className="text-sm text-red-400">{err}</p>}
      <button disabled={busy} className="btn-primary w-full">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} Sign in to dashboard
      </button>
    </form>
  );
}

export default function Login() {
  return (
    <main data-theme="dark" className="relative grid min-h-screen place-items-center overflow-hidden bg-[#030a16] px-5">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[120px]" />
      <div className="card relative w-full max-w-md p-8 md:p-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo.png" alt="Advance Book Publish" className="mx-auto h-16 w-auto" />
        <h1 className="mt-6 text-center font-display text-2xl font-bold text-white">Admin Dashboard</h1>
        <p className="mb-8 mt-1 text-center text-sm text-slate-400">Sign in to manage your website</p>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
