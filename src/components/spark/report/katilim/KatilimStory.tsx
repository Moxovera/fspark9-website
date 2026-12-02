"use client";

import KatilimPhone from "@/components/spark/report/katilim/KatilimPhone";
import { useStagger } from "@/components/spark/report/kyc/useStagger";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useTabs } from "@/components/spark/report/psd3/useTabs";
import type { KatilimStoryProps } from "@/types/content";

/**
 * 07 Kullanıcı hikayesi: dört yıl sekmesi. Solda telefon (mesajlar tek
 * tek gelir, useStagger), sağda başlık, metin, cüzdan şeridi ve "Asıl
 * soru". Cüzdan şeridinde her kurum bir kare; ileri yıla geçince yeni
 * kare bir kez kayarak gelir (anahtarlar sabit, duran kareler yeniden
 * oynamaz), geri dönünce çıkar; sağdaki büyük sayı kurum
 * sayısı. Ok tuşları, Home ve End sekmeler arasında gezer.
 */
export default function KatilimStory({ story, questionLabel, template }: KatilimStoryProps) {
  const stagger = useStagger();
  const tabs = useTabs(story.years.length, 0, (i) => stagger.play(story.years[i].messages.length));
  const year = story.years[tabs.index];

  return (
    <>
      <div role="tablist" className="grid grid-cols-2 min-[641px]:grid-cols-4">
        {story.years.map((y, i) => (
          <button
            key={y.year}
            ref={tabs.setRef(i)}
            type="button"
            role="tab"
            id={`kat-story-tab-${i}`}
            aria-selected={i === tabs.index}
            aria-controls="kat-story-panel"
            tabIndex={i === tabs.index ? 0 : -1}
            onClick={() => tabs.select(i)}
            onKeyDown={(e) => tabs.onKeyDown(e, i)}
            className={`-mr-[1.5px] -mb-[1.5px] grid min-h-11 min-w-0 gap-0.5 border-[1.5px] border-ink px-4 py-3 text-left transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${i === tabs.index ? "bg-ink text-paper" : "bg-white"}`}
          >
            <span className="font-mono text-[11px] tracking-[0.08em] uppercase">{y.year}</span>{" "}
            <span className="font-display text-[15px] font-bold">{y.title}</span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="kat-story-panel"
        aria-labelledby={`kat-story-tab-${tabs.index}`}
        className="mt-[26px] grid grid-cols-1 items-start gap-[clamp(24px,4vw,56px)] min-[861px]:grid-cols-[320px_minmax(0,1fr)]"
      >
        <KatilimPhone messages={year.messages} visible={stagger.visible} keyPrefix={`y${tabs.index}`} />
        <div className="grid min-w-0 gap-[18px]">
          <p className="m-0 font-display text-[clamp(22px,2.6vw,30px)] leading-[1.15] font-bold tracking-[-0.02em]">{year.title}</p>
          <p className="m-0 max-w-[60ch] text-[16.5px]">
            <Psd3Text text={year.text} template={template} />
          </p>
          {year.source && (
            <p className="m-0 text-[14px] text-stone">
              <Psd3Text text={year.source} template={template} />
            </p>
          )}
          <div className="grid gap-2.5 border-t border-rule pt-4">
            <span className="font-mono text-[11.5px] font-medium tracking-[0.08em] text-stone uppercase">{story.walletLabel}</span>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
              <ul className="m-0 flex list-none flex-wrap gap-x-3 gap-y-3 p-0">
                {story.walletItems.slice(0, year.wallet).map((w, i) => (
                  <li key={w} className="kat-in grid w-[72px] justify-items-start gap-1.5">
                    <span aria-hidden="true" className={`block size-9 border-2 border-ink ${i === year.wallet - 1 ? "bg-flare" : "bg-ink"}`} />
                    <span className="text-[12px] leading-[1.25]">{w}</span>
                  </li>
                ))}
              </ul>
              <span className="font-display text-[clamp(48px,6vw,72px)] leading-[0.85] font-extrabold tracking-[-0.045em] tabular-nums">{year.wallet}</span>
            </div>
          </div>
          <div className="border-2 border-flare bg-white p-4">
            <span className="mb-1.5 block font-mono text-[12px] font-medium tracking-[0.08em] uppercase">{questionLabel}</span>{" "}
            <p className="m-0 font-display text-[18px] leading-[1.3] font-bold tracking-[-0.01em]">{year.question}</p>
          </div>
        </div>
      </div>
      <p className="mt-[clamp(28px,4vw,44px)] mb-0 max-w-[64ch] text-[15px] text-stone">{story.fiction}</p>
    </>
  );
}
