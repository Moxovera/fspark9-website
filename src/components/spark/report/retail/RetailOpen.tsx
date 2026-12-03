"use client";

import { useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import RetailCampDot from "@/components/spark/report/retail/RetailCampDot";
import type { RetailOpenProps } from "@/types/content";

const dt = "pt-[3px] font-mono text-[12px] font-medium tracking-[0.08em] text-stone uppercase";

/**
 * 09 Açık kalan alanlar (prototip `.acc`): beş açılır kart, aynı anda bir
 * tane açık. Açılınca Bugün, Boşluk ve Avantajı kimin elinde; sonuncusu
 * 04'teki kamp adıyla çip, 01'deki kamp renginde nokta. Yükseklik
 * grid-rows ile açılır; reduced-motion'da anında.
 */
export default function RetailOpen({ open, campNames, template }: RetailOpenProps) {
  const [sel, setSel] = useState<number | null>(null);

  return (
    <div className="max-w-[900px] border-t-2 border-ink">
      {open.items.map((item, i) => {
        const on = sel === i;
        return (
          <div key={item.title} className="border-b border-rule">
            <h3 className="m-0">
              <button
                type="button"
                id={`rt-open-btn-${i}`}
                aria-expanded={on}
                aria-controls={`rt-open-panel-${i}`}
                onClick={() => setSel(on ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-[18px] text-left font-display text-[20px] leading-[1.2] font-bold tracking-[-0.02em]"
              >
                {item.title}
                <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-6 flex-none transition-transform duration-[240ms] ease-brand motion-reduce:transition-none ${on ? "rotate-45" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </button>
            </h3>
            <div
              id={`rt-open-panel-${i}`}
              role="region"
              aria-labelledby={`rt-open-btn-${i}`}
              inert={!on}
              className={`grid transition-[grid-template-rows] duration-[320ms] ease-brand motion-reduce:transition-none ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <dl className="m-0 mb-5 grid grid-cols-1 gap-x-5 gap-y-0.5 min-[641px]:grid-cols-[200px_minmax(0,1fr)] min-[641px]:gap-y-2.5">
                  <dt className={dt}>{open.labels.today}</dt>{" "}
                  <dd className="m-0 mb-2.5 text-[16px] min-[641px]:mb-0">{item.today}</dd>{" "}
                  <dt className={dt}>{open.labels.gap}</dt>{" "}
                  <dd className="m-0 mb-2.5 text-[16px] min-[641px]:mb-0">
                    {item.gap} <Psd3Text text={item.refs} template={template} />
                  </dd>{" "}
                  <dt className={dt}>{open.labels.edge}</dt>{" "}
                  <dd className="m-0">
                    <span className="inline-flex items-center gap-2 border-[1.5px] border-ink px-2.5 py-1 text-[14px] font-bold">
                      <RetailCampDot camp={item.edge} className="size-2.5" />
                      {campNames[item.edge]}
                    </span>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
