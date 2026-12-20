import { BRAND_ICONS } from "@/lib/brand-icons";
import type { Brand } from "@/lib/types";

export default function BrandLogo({ b }: { b: Brand }) {
  if (b.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={b.image} alt={b.name} className="brand-img h-8 w-auto max-w-[150px] object-contain opacity-70 brightness-0 invert transition group-hover:opacity-100" />;
  }
  const icon = b.icon ? BRAND_ICONS[b.icon] : null;
  const styles: Record<string, string> = {
    serif: "font-serif text-[22px] font-semibold tracking-tight",
    forbes: "font-serif text-[30px] font-bold tracking-tight",
    bold: "font-display text-[22px] font-bold tracking-tight",
    rounded: "font-sans text-[28px] font-semibold lowercase tracking-tight",
    kindle: "font-sans text-[26px] font-light lowercase tracking-wide",
  };
  return (
    <span className="flex items-center gap-2.5 text-fg-2/70 transition group-hover:text-fg">
      {icon && (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
          <path d={icon.path} />
        </svg>
      )}
      <span className={styles[b.style] || "font-display text-[21px] font-semibold"}>{b.name}</span>
    </span>
  );
}
