import CutButton from "@/components/brand/CutButton";
import CutWord from "@/components/brand/CutWord";
import Label from "@/components/brand/Label";
import QuickCheckCta from "@/components/quick-check/QuickCheckCta";
import Reveal from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/icons";
import type { NextStepProps } from "@/types/content";

/**
 * Ink kapanış bloğu (brief v4 §5 NextStep, board Main #next / HomeMobile).
 * Yasal sayfalar, thank-you ve 404 hariç her sayfanın sonunda. Board'da
 * footer aynı Ink bölümün içinde; burada footer ayrı bir blok ve kendi üst
 * boşluğunu (40px / 32px) taşıyor, bu yüzden alt boşluk board'daki
 * 144px / 80px aralıktan o kadar eksik.
 *
 * Başlık v2 (2026-12-05) üç satır: kırılımlar 640px üstünde sabit, en uzun
 * satır ("bir karardan önce") ~8.5em. Board'daki 112px'te 7 sütuna
 * sığmadığı için masaüstü boyu 6vw (88px tavan): 900, 1280 ve 1440'ta
 * sağdaki adım sütununa taşmaz.
 */
export default function NextStep({ content, numbered = false, heading }: NextStepProps) {
  return (
    <section className="on-ink bg-ink px-5 pt-[88px] pb-12 min-[900px]:px-8 min-[900px]:pt-[152px] min-[900px]:pb-[104px] min-[1280px]:px-16">
      <Reveal className="flex flex-col gap-6 min-[900px]:grid min-[900px]:grid-cols-12 min-[900px]:items-start min-[900px]:gap-x-6">
          <div className="contents min-[900px]:col-span-7 min-[900px]:flex min-[900px]:flex-col min-[900px]:gap-8">
            <Label ground="ink">{numbered ? content.homeLabel : content.label}</Label>
            {heading ? (
              // Son Gün sayfalarının kendi kapanış cümlesi (prototip son-gun-01-bo-v3 .closing h2).
              <h2 className="m-0 max-w-[17ch] font-display text-[clamp(36px,5vw,60px)] leading-none font-extrabold tracking-[-0.035em] text-paper">
                {heading}
              </h2>
            ) : (
              <h2 className="m-0 font-display text-[52px] leading-[0.95] font-extrabold tracking-[-0.04em] text-paper min-[900px]:text-[clamp(52px,6vw,88px)] min-[900px]:leading-[0.93] min-[900px]:tracking-[-0.045em]">
                {content.headlineLead.split("\n").map((line) => (
                  <span key={line}>
                    {line}
                    {/* Masaüstünde satır kırılımı sabit, dar ekranda metin kendi akar. */}
                    <br className="hidden min-[640px]:inline" />{" "}
                  </span>
                ))}
                <CutWord>{content.headlineCut}</CutWord>
              </h2>
            )}
            <div className="order-last mt-2 flex flex-col items-start gap-5 min-[900px]:order-none">
              <CutButton label={content.ctaLabel} />
              {content.precheckLinkLabel && (
                <QuickCheckCta className="-my-3 inline-flex min-h-[44px] items-center gap-2 text-left text-[15px] leading-[1.3] font-bold text-paper underline decoration-paper decoration-2 underline-offset-4 transition-[text-decoration-color] duration-150 ease-brand hover:decoration-flare motion-reduce:transition-none">
                  {content.precheckLinkLabel}
                  <ArrowRightIcon className="size-[0.9em] flex-none" />
                </QuickCheckCta>
              )}
            </div>
          </div>
          <ol className="m-0 mt-2 list-none border-b border-inkrule p-0 min-[900px]:col-span-5 min-[900px]:col-start-8 min-[900px]:mt-14">
            {content.steps.map((step, i) => (
              <li
                key={step}
                className="flex items-baseline gap-[18px] border-t border-inkrule py-[18px] min-[900px]:gap-6 min-[900px]:py-[22px]"
              >
                <span className="font-mono text-[12px] leading-[normal] font-medium text-dust min-[900px]:text-[13px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[18px] leading-[1.4] text-paper min-[900px]:text-[21px]">{step}</span>
              </li>
            ))}
          </ol>
      </Reveal>
    </section>
  );
}
