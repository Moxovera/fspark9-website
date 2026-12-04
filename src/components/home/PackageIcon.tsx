import type { PackageIconProps, PackageTheme } from "@/types/content";

/** Simge rengi ve vurgusu karta göre (talimat §4.3): Ink kartta Paper + Flare. */
const COLORS: Record<PackageTheme, { main: string; accent: string; mainFill: string; accentFill: string }> = {
  light: { main: "stroke-ink", accent: "stroke-flare-deep", mainFill: "fill-ink", accentFill: "fill-flare-deep" },
  flare: { main: "stroke-ink", accent: "stroke-flare", mainFill: "fill-ink", accentFill: "fill-flare" },
  ink: { main: "stroke-paper", accent: "stroke-flare", mainFill: "fill-paper", accentFill: "fill-flare" },
};

/**
 * Paket kartının sağ üstündeki 64x64 simge (talimat §4.5): tarama
 * (Röntgen), rota (Expansion), konuşma (Advisory). Dekoratif.
 */
export default function PackageIcon({ icon, theme }: PackageIconProps) {
  const c = COLORS[theme];
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true" className="flex-none">
      {icon === "scan" && (
        <>
          <rect x="4" y="4" width="56" height="56" fill="none" className={c.main} strokeWidth="2.5" />
          <path d="M14 46V34M24 46V22M34 46V28M44 46V16M54 46V38" className={c.main} strokeWidth="5" />
          <path d="M4 30H60" className={c.accent} strokeWidth="2.5" strokeDasharray="4 3" />
        </>
      )}
      {icon === "route" && (
        <>
          <circle cx="12" cy="50" r="6" className={c.mainFill} />
          <path d="M18 48C34 44 22 24 40 20" fill="none" className={c.main} strokeWidth="3" strokeDasharray="5 4" />
          <path d="M46 6c-6 0-10 4.5-10 10 0 7.5 10 18 10 18s10-10.5 10-18c0-5.5-4-10-10-10Z" className={c.mainFill} />
          <circle cx="46" cy="16" r="3.5" className={c.accentFill} />
        </>
      )}
      {icon === "chat" && (
        <>
          <path d="M6 10h36v24H20l-9 8v-8H6Z" fill="none" className={c.main} strokeWidth="3" />
          <path d="M26 40h12l9 8v-8h11V18h-10" fill="none" className={c.main} strokeWidth="3" />
          <path d="M14 20h20M14 26h12" className={c.accent} strokeWidth="3" />
        </>
      )}
    </svg>
  );
}
