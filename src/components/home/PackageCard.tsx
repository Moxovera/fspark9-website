import BookingCta from "@/components/booking/BookingCta";
import PackageIcon from "@/components/home/PackageIcon";
import QuickCheckCta from "@/components/quick-check/QuickCheckCta";
import type { PackageCardProps, PackageTheme } from "@/types/content";

/** Kart renkleri (talimat §4.3). Tik ve ikincil metin her kartta aynı. */
const THEME: Record<
  PackageTheme,
  { shadow: string; head: string; label: string; outcome: string; button: string }
> = {
  light: {
    shadow: "shadow-[10px_10px_0_var(--stone)]",
    head: "bg-sand text-ink",
    label: "text-muted",
    outcome: "bg-paper text-ink",
    button: "bg-white text-ink",
  },
  flare: {
    shadow: "shadow-[10px_10px_0_var(--ink)]",
    head: "bg-flare text-ink",
    label: "text-ink",
    outcome: "bg-flare text-ink",
    button: "bg-flare text-ink",
  },
};

/**
 * Tek paket kartı (talimat §4.2): beyaz gövde, 2px Ink çerçeve, kare köşe,
 * düz gölge. Üstte kartın renginde başlık bloğu (mono etiket, ad, simge,
 * vaat), altta "Kime" satırı, tikli maddeler, varsa ek not, alta yaslı
 * "Size kalan" kutusu ve randevu penceresini açan tam genişlik buton; varsa
 * altında Ön Kontrol penceresini açan ikinci seçenek (metin bağlantısı).
 */
export default function PackageCard({ pkg, audienceLabel, outcomeLabel }: PackageCardProps) {
  const t = THEME[pkg.theme];
  return (
    <article className={`pkg-card flex h-full flex-col border-2 border-ink bg-white ${t.shadow}`}>
      <div className={`flex flex-col gap-3 border-b-2 border-ink px-7 pt-[26px] pb-6 ${t.head}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-[10px]">
            <span className={`font-mono text-[13px] leading-[normal] tracking-[0.06em] ${t.label}`}>{pkg.label}</span>
            <h3 className="m-0 font-display text-[44px] leading-none font-extrabold tracking-[-0.04em]">{pkg.name}</h3>
          </div>
          <PackageIcon icon={pkg.icon} theme={pkg.theme} />
        </div>
        <p className="m-0 font-display text-[20px] leading-[1.3] font-bold tracking-[-0.01em]">{pkg.promise}</p>
      </div>

      <div className="flex flex-1 flex-col gap-[18px] px-7 pt-6 pb-7">
        <p className="m-0 text-[15px] leading-[1.55] text-muted">
          <strong className="text-ink">{audienceLabel}</strong> {pkg.audience}
        </p>
        <ul className="m-0 flex list-none flex-col gap-3 border-t border-rule p-0 pt-4 text-[16px] leading-[1.45] text-ink">
          {pkg.items.map((item) => (
            <li key={`${item.boldPart ?? ""}${item.text}`} className="flex gap-3">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="mt-[3px] flex-none">
                <path d="M4 10.5l4 4 8-9" fill="none" className="stroke-ink" strokeWidth="2.6" />
              </svg>
              <span>
                {item.boldPart && <strong>{item.boldPart}</strong>}
                {item.boldPart ? " " : ""}
                {item.text}
              </span>
            </li>
          ))}
        </ul>
        {pkg.extraNote && <p className="m-0 text-[15px] leading-[1.5] text-muted">{pkg.extraNote}</p>}
        <p className={`m-0 mt-auto px-4 py-[14px] text-[15px] leading-[1.45] ${t.outcome}`}>
          <strong>{outcomeLabel}</strong> {pkg.outcome}
        </p>
        <BookingCta
          className={`pkg-btn block w-full border-2 border-ink p-[15px] text-center text-[17px] leading-[normal] font-bold ${t.button}`}
        >
          {pkg.ctaLabel}
        </BookingCta>
        {pkg.secondaryCtaLabel && (
          <QuickCheckCta className="-my-2 inline-flex min-h-[44px] items-center justify-center self-center text-[15px] leading-[1.3] font-bold text-ink underline decoration-ink decoration-2 underline-offset-4 transition-[text-decoration-color] duration-150 ease-brand hover:decoration-flare motion-reduce:transition-none">
            {pkg.secondaryCtaLabel}
          </QuickCheckCta>
        )}
      </div>
    </article>
  );
}
