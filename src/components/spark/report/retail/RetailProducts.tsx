"use client";

import KatilimCalcTag from "@/components/spark/report/katilim/KatilimCalcTag";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useTabs } from "@/components/spark/report/psd3/useTabs";
import RetailFigures from "@/components/spark/report/retail/RetailFigures";
import RetailReading from "@/components/spark/report/retail/RetailReading";
import RetailTabs from "@/components/spark/report/retail/RetailTabs";
import type { RetailProductsProps } from "@/types/content";

/**
 * 05 Ürünler yakından: altı sekme. Her sekmede üç sayı (sekme ilk
 * açıldığında bir kez sayar; tarih ve oklu sayı saymaz), "Dijital ne
 * yapıyor / Geleneksel ne yapıyor" iki kolon ve okuma. Paneller üst üste
 * durur, sayfa zıplamaz.
 */
export default function RetailProducts({ products, locale, readingLabel, calcLabel, template }: RetailProductsProps) {
  const tabs = useTabs(products.tabs.length);

  return (
    <>
      <RetailTabs labels={products.tabs.map((t) => t.label)} index={tabs.index} idPrefix="rt-prod" setRef={tabs.setRef} onSelect={tabs.select} onKeyDown={tabs.onKeyDown} />
      <div className="grid">
        {products.tabs.map((t, i) => (
          <div
            key={t.label}
            role="tabpanel"
            id={`rt-prod-panel-${i}`}
            aria-labelledby={`rt-prod-tab-${i}`}
            aria-hidden={i !== tabs.index}
            inert={i !== tabs.index}
            className={`col-start-1 row-start-1 min-w-0 ${i === tabs.index ? "visible" : "invisible"}`}
          >
            <RetailFigures figures={t.figures} locale={locale} template={template} variant="band" active={i === tabs.index} />
            <div className="grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
              {(
                [
                  [products.digitalLabel, t.digital, false],
                  [products.traditionalLabel, t.traditional, t.traditionalCalc],
                ] as const
              ).map(([label, text, calc]) => (
                <div key={label} className="min-w-0 border-t-2 border-ink bg-white p-[22px]">
                  <p className="m-0 font-mono text-[12px] font-medium tracking-[0.08em] text-stone uppercase">{label}</p>
                  <p className="mt-2 mb-0 text-[15px]">
                    <Psd3Text text={text} template={template} />
                    {calc && (
                      <>
                        {" "}
                        <KatilimCalcTag label={calcLabel} />
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
            <RetailReading label={readingLabel} text={t.reading} template={template} />
          </div>
        ))}
      </div>
    </>
  );
}
