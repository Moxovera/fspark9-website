"use client";

import { useStagger } from "@/components/spark/report/kyc/useStagger";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useTabs } from "@/components/spark/report/psd3/useTabs";
import RetailTabs from "@/components/spark/report/retail/RetailTabs";
import type { RetailStoryProps } from "@/types/content";

/**
 * 07 Kullanıcı hikayesi: dört yıl sekmesi. Solda telefon (prototip
 * `.phone`): kurum bildirimleri sistem balonu (açık zemin, üstte küçük
 * kurum adı), Leyla sağda Ink sohbet balonu, Tobias solda beyaz; ad ayrı
 * satırda. Sekme değişince mesajlar tek tek gelir (useStagger). Sağda
 * başlık, metin, cüzdan şeridi ve "Asıl soru". Cüzdanda her kurum bir
 * kare; ileri yıla geçince yeni kare bir kez kayarak gelir (anahtarlar
 * sabit, duran kareler yeniden oynamaz), geri dönünce çıkar; sağdaki büyük
 * sayı kurum sayısı. Köşeleri yuvarlak olan tek yer telefon ve balonlar.
 */
export default function RetailStory({ story, questionLabel, template }: RetailStoryProps) {
  const stagger = useStagger();
  const tabs = useTabs(story.years.length, 0, (i) => stagger.play(story.years[i].messages.length));
  const year = story.years[tabs.index];
  const motion = "transition-[opacity,transform] duration-[240ms] ease-brand motion-reduce:transition-none";

  return (
    <>
      <RetailTabs labels={story.years.map((y) => y.year)} index={tabs.index} idPrefix="rt-story" setRef={tabs.setRef} onSelect={tabs.select} onKeyDown={tabs.onKeyDown} />
      <div
        role="tabpanel"
        id={`rt-story-panel-${tabs.index}`}
        aria-labelledby={`rt-story-tab-${tabs.index}`}
        className="grid grid-cols-1 items-start gap-12 min-[861px]:grid-cols-[320px_minmax(0,1fr)]"
      >
        <div
          aria-live="polite"
          className="relative mx-auto min-h-[480px] w-[300px] max-w-full rounded-[36px] border-[10px] border-ink bg-white px-3.5 pt-9 pb-5 before:absolute before:top-2.5 before:left-1/2 before:h-4 before:w-[84px] before:-translate-x-1/2 before:rounded-[10px] before:bg-ink before:content-['']"
        >
          {year.messages.map((m, i) => {
            const hidden = i < stagger.visible ? "" : "translate-y-2 opacity-0";
            const me = m.kind === "me";
            return (
              <div key={`${tabs.index}-${i}`} className={`mb-3 ${me ? "text-right" : ""} ${motion} ${hidden}`}>
                <div className="mb-[3px] font-mono text-[10px] font-medium tracking-[0.06em] text-stone uppercase">{m.from}</div>{" "}
                <div
                  className={`text-left text-[14px] leading-[1.4] ${
                    m.kind === "system"
                      ? "block rounded-lg border border-rule bg-paper px-3 py-[9px]"
                      : me
                        ? "inline-block max-w-[88%] rounded-[14px] rounded-br-[4px] bg-ink px-3 py-[9px] text-paper"
                        : "inline-block max-w-[88%] rounded-[14px] rounded-bl-[4px] border border-ink bg-white px-3 py-[9px]"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            );
          })}
        </div>
        <div className="min-w-0">
          <h3 className="m-0 mb-2.5 font-display text-[28px] leading-[1.15] font-bold tracking-[-0.02em]">{year.title}</h3>
          <p className="m-0">{year.text}</p>
          <div className="my-[22px] flex items-end justify-between gap-4 border-y border-rule py-4">
            <div className="min-w-0">
              <p className="m-0 mb-2.5 font-mono text-[12px] font-medium tracking-[0.08em] text-stone uppercase">{story.walletLabel}</p>
              <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
                {year.wallet.map((w) => (
                  <li key={w} className="kat-in flex w-[76px] flex-col gap-1.5">
                    <i aria-hidden="true" className="block size-10 bg-ink" />
                    <span className="text-[12px] leading-[1.2] text-stone">{w}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="font-display text-[56px] leading-none font-extrabold tabular-nums">{year.wallet.length}</div>
          </div>
          <div className="border-2 border-flare bg-white px-[18px] py-4">
            <span className="font-mono text-[12px] font-medium tracking-[0.08em] uppercase">{questionLabel}</span>{" "}
            <p className="mt-1.5 mb-0 font-display text-[18px] leading-[1.3] font-bold">{year.question}</p>
          </div>
          {year.source && (
            <p className="mt-3.5 mb-0 text-[14px] leading-[1.5] text-stone">
              <Psd3Text text={year.source} template={template} />
            </p>
          )}
        </div>
      </div>
      <p className="mt-9 mb-0 text-[14px] leading-[1.5] text-stone italic">{story.fiction}</p>
    </>
  );
}
