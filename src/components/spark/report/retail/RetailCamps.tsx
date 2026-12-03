"use client";

import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useTabs } from "@/components/spark/report/psd3/useTabs";
import RetailReading from "@/components/spark/report/retail/RetailReading";
import RetailTabs from "@/components/spark/report/retail/RetailTabs";
import type { RetailCampsProps } from "@/types/content";

/**
 * 04 Beş kamp: 01'deki kamp adlarıyla beş sekme. Paneller aynı ızgara
 * hücresinde üst üste durur, sadece seçili olan görünür; kap en uzun
 * panelin boyunda kaldığı için sekme değişince sayfa zıplamaz.
 */
export default function RetailCamps({ camps, campNames, readingLabel, template }: RetailCampsProps) {
  const tabs = useTabs(camps.tabs.length);

  return (
    <>
      <RetailTabs
        labels={camps.tabs.map((t) => campNames[t.key])}
        index={tabs.index}
        idPrefix="rt-camp"
        setRef={tabs.setRef}
        onSelect={tabs.select}
        onKeyDown={tabs.onKeyDown}
      />
      <div className="grid">
        {camps.tabs.map((t, i) => (
          <div
            key={t.key}
            role="tabpanel"
            id={`rt-camp-panel-${i}`}
            aria-labelledby={`rt-camp-tab-${i}`}
            aria-hidden={i !== tabs.index}
            inert={i !== tabs.index}
            className={`col-start-1 row-start-1 min-w-0 ${i === tabs.index ? "visible" : "invisible"}`}
          >
            <p className="m-0 mb-[22px] max-w-[60ch] text-[18px]">{t.definition}</p>
            <div className="grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
              {t.players.map((p) => (
                <div key={p.name} className="min-w-0 border-t-2 border-ink bg-paper p-[22px]">
                  <h3 className="m-0 mb-2.5 font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em]">{p.name}</h3>
                  <p className="m-0 text-[15px]">
                    {p.text} <Psd3Text text={p.refs} template={template} />
                  </p>
                </div>
              ))}
            </div>
            <RetailReading label={readingLabel} text={t.reading} template={template} onWhite />
          </div>
        ))}
      </div>
    </>
  );
}
