import BackLink from "@/components/brand/BackLink";
import Label from "@/components/brand/Label";
import type { PageOpeningProps } from "@/types/content";

const HEADING = {
  work: "text-[48px] min-[900px]:text-[clamp(64px,6.667vw,96px)]",
} as const;

const PAD = {
  work: "min-[900px]:pt-[72px] min-[900px]:pb-[88px]",
} as const;

/**
 * Alt sayfa açılışı (board WorkList ve mobil karşılığı): Ink zemin, geri
 * linki, etiket ve başlık. (Hizmet sayfaları ve kadranlı açılışları
 * 2026-12-04'te kalktı.)
 */
export default function PageOpening({
  backHref,
  backLabel,
  label,
  heading,
  variant = "work",
  children,
}: PageOpeningProps) {
  return (
    <section className="on-ink bg-ink pt-16 min-[900px]:pt-[84px]">
      <div
        className={`flex flex-col gap-5 px-5 pt-6 pb-16 min-[900px]:grid min-[900px]:grid-cols-12 min-[900px]:items-center min-[900px]:gap-x-6 min-[900px]:px-8 min-[1280px]:px-16 ${PAD[variant]}`}
      >
        <div className="flex flex-col gap-5 min-[900px]:col-span-8 min-[900px]:gap-7">
          <BackLink href={backHref} label={backLabel} ground="ink" className="-mb-2" />
          <Label ground="ink">{label}</Label>
          <h1
            className={`m-0 font-display leading-[0.98] font-extrabold tracking-[-0.04em] text-balance text-paper min-[900px]:leading-[0.95] ${HEADING[variant]}`}
          >
            {heading}
          </h1>
          {children}
        </div>
      </div>
    </section>
  );
}
