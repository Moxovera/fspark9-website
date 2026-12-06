import Label from "@/components/brand/Label";
import Reveal from "@/components/ui/Reveal";
import PackageCard from "@/components/home/PackageCard";
import PackageRetainer from "@/components/home/PackageRetainer";
import { PACKAGES_ID } from "@/lib/packages";
import type { PackagesSectionProps } from "@/types/content";

const H2 =
  "m-0 font-display text-[36px] leading-[1.02] font-extrabold tracking-[-0.035em] text-ink min-[900px]:text-[56px] min-[900px]:leading-none";

/**
 * 01 · Paketler (2026-12-04, v2 2026-12-05). Paper zemin; solda etiket ve
 * başlık, sağda kısa not; altında eşit genişlik ve yükseklikte iki kart
 * (768px ve üstünde yan yana, altında alt alta), kartlar arasında öne
 * çıkarma yok. Kartların 28px altında Advisory şeridi, kartlarla aynı
 * genişlikte (sağdaki 10px gölge payı ikisinde de).
 *
 * Kartların gölgesi ve yükselmesi sarmalayıcının dışına taşar; Reveal'in
 * translateY'si sticky olmayan bu bölümde sorun değil.
 */
export default function Packages({ content }: PackagesSectionProps) {
  const reserveSecondary = content.items.some((pkg) => pkg.secondaryCtaLabel);
  return (
    <section id={PACKAGES_ID} className="scroll-mt-16 bg-paper px-5 pt-16 pb-20 min-[900px]:scroll-mt-[84px] min-[900px]:px-8 min-[900px]:pt-[136px] min-[900px]:pb-[136px] min-[1280px]:px-16">
      <Reveal className="flex flex-col gap-10 min-[900px]:gap-[52px]">
        <div className="flex flex-col gap-5 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between min-[900px]:gap-6">
          <div className="flex flex-col gap-4 min-[900px]:gap-5">
            <Label>{content.label}</Label>
            <h2 className={H2}>{content.title}</h2>
          </div>
          <p className="m-0 max-w-[40ch] text-[17px] leading-[1.55] text-muted">{content.note}</p>
        </div>
        <div className="flex flex-col gap-7 pr-[10px]">
          <div className="grid grid-cols-1 items-stretch gap-7 min-[768px]:grid-cols-2">
            {content.items.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} audienceLabel={content.audienceLabel} outcomeLabel={content.outcomeLabel} reserveSecondary={reserveSecondary} />
            ))}
          </div>
          <PackageRetainer content={content.retainer} />
        </div>
      </Reveal>
    </section>
  );
}
