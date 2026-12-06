import { useId } from "react";

import BookingCta from "@/components/booking/BookingCta";
import PackageIcon from "@/components/home/PackageIcon";
import QuickCheckCta from "@/components/quick-check/QuickCheckCta";
import { splitPromise } from "@/lib/packages";
import type { PackageCardProps, PackageTheme } from "@/types/content";

/**
 * Kart renkleri (v2 §4.3, v3 §2.2-2.3). Light (Röntgen) beyaz, Flare
 * (Expansion) sarı zemin; vurgu sarı zeminde beyazın %70'i, beyaz zeminde
 * Flare. "Size kalan" bloğu light'ta Flare üstüne Ink, flare'de Ink üstüne
 * Flare (sarı kartta sarı blok kaybolurdu).
 */
const THEME: Record<
  PackageTheme,
  { card: string; mark: string; outcome: string; button: string }
> = {
  light: {
    card: "bg-white shadow-[10px_10px_0_var(--stone)]",
    mark: "pkg-mark-light",
    outcome: "bg-flare text-ink",
    button: "bg-white text-ink",
  },
  flare: {
    card: "bg-flare shadow-[10px_10px_0_var(--ink)]",
    mark: "pkg-mark-flare",
    outcome: "bg-ink text-flare",
    button: "bg-white text-ink",
  },
};

/**
 * Tek paket kartı (v3 2026-12-06): önce vaat okunur, en son "Size kalan"
 * bloğu ve buton. Üst satırda simge, mono etiket ve sağda küçük paket adı
 * etiketi (768px altında etiketin altına iner); vaat kartın başlığı (h3,
 * vurgulu kısmı fosforlu kalem); "Kime" satırı; ince ayraç; tikli maddeler;
 * varsa ek not; alta yaslı "Size kalan" bloğu; randevu penceresini açan
 * buton; varsa altında Ön Kontrol penceresini açan ikinci seçenek (yoksa ve
 * diğer kartta varsa 768px üstünde yeri boş tutulur, bloklar aynı hizada).
 * Kartın erişilebilir adı paket adı (aria-labelledby).
 */
export default function PackageCard({ pkg, audienceLabel, outcomeLabel, reserveSecondary }: PackageCardProps) {
  const t = THEME[pkg.theme];
  const nameId = useId();
  const parts = splitPromise(pkg.promise, pkg.promiseHighlight);
  return (
    <article
      aria-labelledby={nameId}
      className={`pkg-card flex h-full flex-col border-2 border-ink px-6 pt-6 pb-7 text-ink min-[768px]:px-7 min-[768px]:pt-[26px] ${t.card}`}
    >
      <div className="flex items-start gap-3">
        <PackageIcon icon={pkg.icon} theme={pkg.theme} size={40} />
        <div className="flex min-h-10 min-w-0 flex-1 flex-col items-start gap-2 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between min-[768px]:gap-3">
          <span className="pt-[11px] font-mono text-[13px] leading-[normal] tracking-[0.06em] min-[768px]:pt-0">{pkg.label}</span>
          <span
            id={nameId}
            className="flex-none border-[1.5px] border-ink px-[10px] py-1 font-display text-[13px] leading-[normal] font-bold"
          >
            {pkg.name}
          </span>
        </div>
      </div>

      <h3 className="mt-7 mb-4 font-display text-[28px] leading-[1.08] font-extrabold tracking-[-0.02em] text-ink min-[768px]:max-w-[18ch] min-[768px]:text-[clamp(28px,2.6vw,40px)]">
        {parts ? (
          <>
            {parts[0]}
            <mark className={`pkg-mark ${t.mark}`}>{parts[1]}</mark>
            {parts[2]}
          </>
        ) : (
          pkg.promise
        )}
      </h3>

      <p className="m-0 text-[15px] leading-[1.55] text-muted">
        <strong className="text-ink">{audienceLabel}</strong> {pkg.audience}
      </p>

      <hr className="my-5 h-0 border-0 border-t border-ink/20" />

      <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[16px] leading-[1.45] text-ink">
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

      {pkg.extraNote && <p className="m-0 mt-[18px] text-[14px] leading-[1.5] text-muted">{pkg.extraNote}</p>}

      <div className={`mt-6 border-2 border-ink px-[22px] py-5 min-[768px]:mt-auto ${t.outcome}`}>
        <p className="m-0 font-mono text-[12px] leading-[normal] tracking-[0.08em] opacity-75">{outcomeLabel}</p>
        <p className="m-0 mt-2 font-display text-[clamp(18px,1.5vw,21px)] leading-[1.3] font-bold">{pkg.outcome}</p>
      </div>

      <BookingCta
        className={`pkg-btn mt-4 block w-full border-2 border-ink p-[15px] text-center text-[17px] leading-[normal] font-bold ${t.button}`}
      >
        {pkg.ctaLabel}
      </BookingCta>
      {pkg.secondaryCtaLabel ? (
        <QuickCheckCta className="mt-[10px] -mb-2 inline-flex min-h-[44px] items-center justify-center self-center text-[15px] leading-[1.3] font-bold text-ink underline decoration-ink decoration-2 underline-offset-4 transition-[text-decoration-color] duration-150 ease-brand hover:decoration-flare motion-reduce:transition-none">
          {pkg.secondaryCtaLabel}
        </QuickCheckCta>
      ) : (
        reserveSecondary && <span aria-hidden="true" className="mt-[10px] -mb-2 hidden min-h-[44px] min-[768px]:block" />
      )}
    </article>
  );
}
