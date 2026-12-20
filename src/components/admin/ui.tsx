"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, Copy, ImagePlus, Loader2, Plus, RotateCcw, Save, Trash2, Undo2, X, Camera } from "lucide-react";
import { ICON_NAMES } from "@/components/Icon";
import Icon from "@/components/Icon";

export const inputCls =
  "w-full rounded-lg border border-white/10 bg-[#0a1830] px-3.5 py-2.5 text-[14.5px] text-white placeholder:text-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10";

export function PageTitle({ title, desc, children }: { title: string; desc?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <h1 className="font-display text-2xl font-bold text-white md:text-3xl">{title}</h1>
        {desc && <p className="mt-1.5 max-w-2xl text-slate-400">{desc}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function Panel({ title, desc, children, right }: { title?: string; desc?: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <section className="mb-6 rounded-2xl border border-white/[0.08] bg-[#071328] p-5 md:p-6">
      {(title || right) && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            {title && <h2 className="font-display text-lg font-semibold text-white">{title}</h2>}
            {desc && <p className="mt-1 text-sm text-slate-400">{desc}</p>}
          </div>
          {right}
        </div>
      )}
      {children}
    </section>
  );
}

export function Field({ label, hint, children, full }: { label: string; hint?: string; children: React.ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-[13px] font-medium text-slate-300">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

export function Grid({ children, cols = 2 }: { children: React.ReactNode; cols?: 1 | 2 | 3 }) {
  return <div className={`grid gap-4 ${cols === 1 ? "" : cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>{children}</div>;
}

export function Text({ value, onChange, placeholder, type = "text" }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return <input type={type} value={value ?? ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={inputCls} />;
}

export function Num({ value, onChange, step = 1 }: { value: number; onChange: (v: number) => void; step?: number }) {
  return <input type="number" step={step} value={Number.isFinite(value) ? value : 0} onChange={(e) => onChange(parseFloat(e.target.value) || 0)} className={inputCls} />;
}

export function Area({ value, onChange, rows = 4, placeholder, mono }: { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string; mono?: boolean }) {
  return (
    <textarea
      value={value ?? ""}
      rows={rows}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputCls} resize-y leading-relaxed ${mono ? "font-mono text-[13px]" : ""}`}
    />
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className="inline-flex items-center gap-3 text-sm text-slate-300">
      <span className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-emerald-500" : "bg-slate-700"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-[22px]" : "left-0.5"}`} />
      </span>
      {label}
    </button>
  );
}

export function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
      {options.map((o) => (
        <option key={o.value} value={o.value} className="bg-[#0a1830]">
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function IconPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen(!open)} className={`${inputCls} flex items-center gap-3 text-left`}>
        <Icon name={value} className="h-5 w-5 text-emerald-400" />
        <span className="flex-1">{value || "Choose icon"}</span>
        <ChevronDown className="h-4 w-4 text-slate-500" />
      </button>
      {open && (
        <div className="absolute z-30 mt-2 grid max-h-64 w-full grid-cols-6 gap-1 overflow-y-auto rounded-xl border border-white/10 bg-[#0a1830] p-2 shadow-2xl sm:grid-cols-8">
          {ICON_NAMES.map((n) => (
            <button
              key={n}
              type="button"
              title={n}
              onClick={() => {
                onChange(n);
                setOpen(false);
              }}
              className={`grid aspect-square place-items-center rounded-lg hover:bg-emerald-400/15 ${n === value ? "bg-emerald-400/20 text-emerald-300" : "text-slate-300"}`}
            >
              <Icon name={n} className="h-5 w-5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ImageInput({ value, onChange, aspect = "aspect-video", screenshotOf, small }: { value: string; onChange: (v: string) => void; aspect?: string; screenshotOf?: string; small?: boolean }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function upload(f: File) {
    setBusy(true);
    setErr("");
    const fd = new FormData();
    fd.append("file", f);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setErr(j.error || "Upload failed");
    onChange(j.url);
  }
  return (
    <div className="space-y-2">
      <div
        className={`group relative ${small ? "h-24 w-24" : `${aspect} w-full max-w-md`} overflow-hidden rounded-xl border border-dashed border-white/15 bg-[repeating-conic-gradient(#0d1d38_0_25%,#0a1830_0_50%)] bg-[length:16px_16px]`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) upload(f);
        }}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-full w-full object-contain" />
        ) : (
          <div className="grid h-full place-items-center text-center text-xs text-slate-500">
            <span>
              <ImagePlus className="mx-auto mb-1 h-6 w-6" />
              Drop or upload
            </span>
          </div>
        )}
        {busy && (
          <div className="absolute inset-0 grid place-items-center bg-black/60">
            <Loader2 className="h-6 w-6 animate-spin text-emerald-400" />
          </div>
        )}
      </div>
      <div className="flex max-w-md flex-wrap gap-2">
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        <button type="button" onClick={() => ref.current?.click()} className="btn-sm">
          <ImagePlus className="h-3.5 w-3.5" /> Upload
        </button>
        {screenshotOf && (
          <button type="button" onClick={() => onChange(`https://s0.wp.com/mshots/v1/${encodeURIComponent(screenshotOf)}?w=1280&h=800`)} className="btn-sm" title="Use an automatic live screenshot of the website">
            <Camera className="h-3.5 w-3.5" /> Auto screenshot
          </button>
        )}
        {value && (
          <button type="button" onClick={() => onChange("")} className="btn-sm">
            <X className="h-3.5 w-3.5" /> Remove
          </button>
        )}
      </div>
      {!small && <input value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder="…or paste an image URL" className={`${inputCls} max-w-md !py-2 text-xs`} />}
      {err && <p className="text-xs text-red-400">{err}</p>}
    </div>
  );
}

export function StringList({ value, onChange, placeholder, area }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string; area?: boolean }) {
  return (
    <div className="space-y-2">
      {value.map((v, i) => (
        <div key={i} className="flex gap-2">
          {area ? (
            <Area value={v} rows={2} onChange={(nv) => onChange(value.map((x, j) => (j === i ? nv : x)))} />
          ) : (
            <Text value={v} placeholder={placeholder} onChange={(nv) => onChange(value.map((x, j) => (j === i ? nv : x)))} />
          )}
          <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-lg border border-white/10 text-slate-400 hover:border-red-400/50 hover:text-red-400" aria-label="Remove">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, ""])} className="btn-sm">
        <Plus className="h-3.5 w-3.5" /> Add
      </button>
    </div>
  );
}

export function ListEditor<T>({
  items,
  onChange,
  render,
  create,
  title,
  thumb,
  addLabel = "Add item",
  defaultOpen = false,
}: {
  items: T[];
  onChange: (v: T[]) => void;
  render: (item: T, update: (patch: Partial<T>) => void, index: number) => React.ReactNode;
  create: () => T;
  title: (item: T, i: number) => string;
  thumb?: (item: T) => React.ReactNode;
  addLabel?: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen ? 0 : null);
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const n = [...items];
    [n[i], n[j]] = [n[j], n[i]];
    onChange(n);
    setOpen(open === i ? j : open);
  };
  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <div key={i} className={`overflow-hidden rounded-xl border transition ${open === i ? "border-emerald-400/30 bg-[#081a33]" : "border-white/[0.08] bg-[#081529]"}`}>
          <div className="flex items-center gap-3 px-4 py-3">
            <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
              <ChevronDown className={`h-4 w-4 shrink-0 text-slate-500 transition ${open === i ? "rotate-180" : ""}`} />
              {thumb?.(it)}
              <span className="truncate font-medium text-white">{title(it, i) || <span className="text-slate-500">Untitled</span>}</span>
            </button>
            <div className="flex shrink-0 items-center gap-1">
              <IconBtn onClick={() => move(i, -1)} label="Move up">
                <ArrowUp className="h-3.5 w-3.5" />
              </IconBtn>
              <IconBtn onClick={() => move(i, 1)} label="Move down">
                <ArrowDown className="h-3.5 w-3.5" />
              </IconBtn>
              <IconBtn
                onClick={() => {
                  const n = [...items];
                  const copy = structuredClone(it) as T & { id?: string };
                  if (copy && typeof copy === "object" && "id" in copy) copy.id = Math.random().toString(36).slice(2, 10);
                  n.splice(i + 1, 0, copy);
                  onChange(n);
                }}
                label="Duplicate"
              >
                <Copy className="h-3.5 w-3.5" />
              </IconBtn>
              <IconBtn
                danger
                onClick={() => {
                  if (confirm(`Delete "${title(it, i) || "this item"}"?`)) {
                    onChange(items.filter((_, j) => j !== i));
                    setOpen(null);
                  }
                }}
                label="Delete"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </IconBtn>
            </div>
          </div>
          {open === i && <div className="border-t border-white/[0.06] p-4 md:p-5">{render(it, (patch) => onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x))), i)}</div>}
        </div>
      ))}
      <button
        type="button"
        onClick={() => {
          onChange([...items, create()]);
          setOpen(items.length);
        }}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-400/30 py-3.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-400/5"
      >
        <Plus className="h-4 w-4" /> {addLabel}
      </button>
    </div>
  );
}

function IconBtn({ children, onClick, label, danger }: { children: React.ReactNode; onClick: () => void; label: string; danger?: boolean }) {
  return (
    <button type="button" onClick={onClick} title={label} aria-label={label} className={`grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/5 ${danger ? "hover:text-red-400" : "hover:text-white"}`}>
      {children}
    </button>
  );
}

export function SaveBar({ dirty, saving, onSave, onDiscard, onReset }: { dirty: boolean; saving: boolean; onSave: () => void; onDiscard: () => void; onReset?: () => void }) {
  return (
    <div className="sticky bottom-0 z-20 -mx-4 mt-8 border-t border-white/10 bg-[#050e1f]/90 px-4 py-4 backdrop-blur-xl md:-mx-8 md:px-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className={`mr-auto flex items-center gap-2 text-sm ${dirty ? "text-amber-300" : "text-slate-500"}`}>
          <span className={`h-2 w-2 rounded-full ${dirty ? "bg-amber-400" : "bg-slate-600"}`} />
          {dirty ? "You have unsaved changes" : "All changes saved"}
        </span>
        {onReset && (
          <button type="button" onClick={onReset} className="btn-sm" title="Restore defaults for this section">
            <RotateCcw className="h-3.5 w-3.5" /> Defaults
          </button>
        )}
        <button type="button" disabled={!dirty || saving} onClick={onDiscard} className="btn-sm disabled:opacity-40">
          <Undo2 className="h-3.5 w-3.5" /> Discard
        </button>
        <button
          type="button"
          disabled={!dirty || saving}
          onClick={onSave}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 px-5 py-2.5 text-sm font-semibold text-[#03140a] shadow-lg shadow-emerald-500/20 transition disabled:opacity-40"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save & Publish
        </button>
      </div>
    </div>
  );
}

export function Loading() {
  return (
    <div className="grid h-64 place-items-center">
      <Loader2 className="h-7 w-7 animate-spin text-emerald-400" />
    </div>
  );
}

export const uid = () => Math.random().toString(36).slice(2, 10);
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
