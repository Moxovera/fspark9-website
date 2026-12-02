"use client";

import KatilimCalcTag from "@/components/spark/report/katilim/KatilimCalcTag";
import KatilimReading from "@/components/spark/report/katilim/KatilimReading";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useTabs } from "@/components/spark/report/psd3/useTabs";
import type { KatilimClustersProps } from "@/types/content";

/**
 * 04 Dört küme: dört sekme. Bütün paneller aynı ızgara hücresinde üst
 * üste durur, sadece seçili olan görünür; kap en uzun panelin boyunda
 * kaldığı için sekme değişince sayfa zıplamaz. Ok tuşları, Home ve End
 * sekmeler arasında gezer.
 */
export default function KatilimClusters({ clusters, readingLabel, calcLabel, template }: KatilimClustersProps) {
  const tabs = useTabs(clusters.tabs.length);

  return (
    <>
      <div role="tablist" className="grid grid-cols-2 min-[761px]:grid-cols-4">
        {clusters.tabs.map((t, i) => (
          <button
            key={t.key}
            ref={tabs.setRef(i)}
            type="button"
            role="tab"
            id={`kat-cluster-tab-${t.key}`}
            aria-selected={i === tabs.index}
            aria-controls={`kat-cluster-panel-${t.key}`}
            tabIndex={i === tabs.index ? 0 : -1}
            onClick={() => tabs.select(i)}
            onKeyDown={(e) => tabs.onKeyDown(e, i)}
            className={`-mr-[1.5px] -mb-[1.5px] grid min-h-11 min-w-0 gap-0.5 border-[1.5px] border-ink px-4 py-3 text-left transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${i === tabs.index ? "bg-ink text-paper" : "bg-white"}`}
          >
            <span className="font-mono text-[11px] tracking-[0.08em] uppercase">{String(i + 1).padStart(2, "0")}</span>{" "}
            <span className="font-display text-[15.5px] leading-[1.2] font-bold">{t.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-[26px] grid">
        {clusters.tabs.map((t, i) => (
          <div
            key={t.key}
            role="tabpanel"
            id={`kat-cluster-panel-${t.key}`}
            aria-labelledby={`kat-cluster-tab-${t.key}`}
            aria-hidden={i !== tabs.index}
            inert={i !== tabs.index}
            className={`col-start-1 row-start-1 min-w-0 ${i === tabs.index ? "visible" : "invisible"}`}
          >
            <p className="m-0 mb-6 max-w-[60ch] font-display text-[clamp(20px,2.4vw,26px)] leading-[1.25] font-bold tracking-[-0.015em]">{t.definition}</p>
            <div className="grid grid-cols-1 gap-5 min-[861px]:grid-cols-2">
              {t.banks.map((b) => (
                <article key={b.name} className="grid min-w-0 content-start gap-3 border-t-2 border-ink bg-white px-[22px] pt-[20px] pb-[24px]">
                  <div className="flex flex-wrap items-start justify-between gap-2.5">
                    <h3 className="m-0 font-display text-[21px] leading-[1.15] font-extrabold tracking-[-0.015em]">{b.name}</h3>
                    {b.setup && (
                      <>
                        {" "}
                        <span className="border-[1.5px] border-dashed border-ink px-[7px] py-[3px] font-mono text-[10.5px] tracking-[0.08em] whitespace-nowrap uppercase">{clusters.setupLabel}</span>
                      </>
                    )}
                  </div>
                  <p className="m-0 text-[15.5px]">
                    <Psd3Text text={b.text} template={template} /> <Psd3Text text={b.refs} template={template} />
                    {b.calc && (
                      <>
                        {" "}
                        <KatilimCalcTag label={calcLabel} />
                      </>
                    )}
                  </p>
                </article>
              ))}
            </div>
            <KatilimReading label={readingLabel} text={t.reading} template={template} />
          </div>
        ))}
      </div>
    </>
  );
}
