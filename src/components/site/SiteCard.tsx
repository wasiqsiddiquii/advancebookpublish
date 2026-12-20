import { ArrowUpRight } from "lucide-react";

/* ---------------- BROWSER FRAME CARD (authors & portfolio) ---------------- */
export default function SiteCard({ name, subtitle, description, url, image, tag, index = 0 }: { name: string; subtitle?: string; description?: string; url: string; image: string; tag?: string; index?: number }) {
  const shot = image || `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1280&h=800`;
  let host = url;
  try {
    host = new URL(url).host.replace(/^www\./, "");
  } catch {}
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-hover reveal group block overflow-hidden"
      style={{ ["--d" as string]: `${(index % 3) * 90}ms` }}
    >
      <div className="flex items-center gap-2 border-b border-fg/[0.06] bg-fg/[0.03] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-black/30 px-3 py-1 text-center text-[11px] text-muted">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot} alt={`${name} website`} loading="lazy" className="h-full w-full object-cover object-top transition duration-[1.2s] ease-out group-hover:scale-[1.06]" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-80" />
        {tag && <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs text-white backdrop-blur">{tag}</span>}
        <span className="absolute right-4 top-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-emerald-400 text-[#03140a] opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-fg transition group-hover:text-emerald-300">{name}</h3>
        {subtitle && <p className="mt-1 text-sm text-emerald-300/80">{subtitle}</p>}
        {description && <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{description}</p>}
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-fg-2 group-hover:text-fg">
          Visit website <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </a>
  );
}

