"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Content } from "@/lib/types";

type Toast = { id: number; type: "ok" | "err"; text: string };

type Ctx = {
  content: Content | null;
  storageMode: string;
  vercel: boolean;
  save: <K extends keyof Content>(key: K, data: Content[K]) => Promise<boolean>;
  reset: (key: keyof Content) => Promise<boolean>;
  toast: (text: string, type?: "ok" | "err") => void;
  reload: () => Promise<void>;
};

const AdminCtx = createContext<Ctx | null>(null);

export function useAdmin() {
  const c = useContext(AdminCtx);
  if (!c) throw new Error("useAdmin outside provider");
  return c;
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<Content | null>(null);
  const [storageMode, setStorage] = useState("file");
  const [vercel, setVercel] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((text: string, type: "ok" | "err" = "ok") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const reload = useCallback(async () => {
    const res = await fetch("/api/admin/content", { cache: "no-store" });
    if (res.status === 401) {
      location.href = "/admin/login";
      return;
    }
    const j = await res.json();
    setContent(j.content);
    setStorage(j.storageMode);
    setVercel(j.vercel);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const put = useCallback(
    async (body: object) => {
      const res = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast(j.error || "Save failed", "err");
        return false;
      }
      setContent(j.content);
      return true;
    },
    [toast]
  );

  const save = useCallback(
    async <K extends keyof Content>(section: K, data: Content[K]) => {
      const ok = await put({ section, data });
      if (ok) toast("Saved & published ✓");
      return ok;
    },
    [put, toast]
  );
  const reset = useCallback(
    async (section: keyof Content) => {
      const ok = await put({ section, reset: true });
      if (ok) toast("Restored defaults");
      return ok;
    },
    [put, toast]
  );

  const value = useMemo(() => ({ content, storageMode, vercel, save, reset, toast, reload }), [content, storageMode, vercel, save, reset, toast, reload]);

  return (
    <AdminCtx.Provider value={value}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] space-y-2">
        {toasts.map((t) => (
          <div key={t.id} className={`rounded-xl px-4 py-3 text-sm font-medium shadow-2xl ${t.type === "ok" ? "bg-emerald-500 text-[#03140a]" : "bg-red-500 text-white"}`}>
            {t.text}
          </div>
        ))}
      </div>
    </AdminCtx.Provider>
  );
}

/** Local draft of one content section with dirty tracking. */
export function useSection<K extends keyof Content>(key: K) {
  const { content, save, reset } = useAdmin();
  const [draft, setDraft] = useState<Content[K] | null>(null);
  const [saving, setSaving] = useState(false);
  const original = content ? content[key] : null;

  useEffect(() => {
    if (original) setDraft(structuredClone(original));
  }, [original]);

  const dirty = useMemo(() => draft !== null && JSON.stringify(draft) !== JSON.stringify(original), [draft, original]);

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  return {
    draft,
    setDraft: setDraft as (v: Content[K] | ((p: Content[K]) => Content[K])) => void,
    dirty,
    saving,
    save: async () => {
      if (!draft) return;
      setSaving(true);
      await save(key, draft);
      setSaving(false);
    },
    discard: () => original && setDraft(structuredClone(original)),
    resetDefaults: async () => {
      if (!confirm("Restore this section to the original default content? Your edits in this section will be lost.")) return;
      await reset(key);
    },
  };
}
