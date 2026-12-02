"use client";

import { useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { KatilimOpenProps } from "@/types/content";

const small = "font-mono text-[11.5px] font-medium tracking-[0.08em] text-stone uppercase";

/**
 * 08 Açık kalan alanlar: beş açılır kart, aynı anda bir tane açık.
 * Açılınca Bugün, Boşluk ve Avantajı kimin elinde; sonuncusu 04'teki küme
 * adı gibi çip. Yükseklik grid-rows ile açılır; reduced-motion'da anında.
 */
export default function KatilimOpen({ open, template }: KatilimOpenProps) {
  const [sel, setSel] = useState<number | null>(null);

  return (
    <div className="grid border-t-2 border-ink">
      {open.items.map((item, i) => {
        const on = sel === i;
        return (
          <div key={item.title} className="border-b border-rule bg-white">
            <h3 className="m-0">
              <button
                type="button"
                id={`kat-open-btn-${i}`}
                aria-expanded={on}
                aria-controls={`kat-open-panel-${i}`}
                onClick={() => setSel(on ? null : i)}
                className="grid min-h-14 w-full grid-cols-[40px_minmax(0,1fr)_24px] items-center gap-3 px-[clamp(14px,2.4vw,22px)] py-3 text-left"
              >
                <span className="font-mono text-[12px] text-stone">{String(i + 1).padStart(2, "0")}</span>{" "}
                <span className="font-display text-[clamp(18px,2.2vw,22px)] leading-[1.2] font-extrabold tracking-[-0.015em]">{item.title}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="M12 5v14" className={`origin-center transition-transform duration-[240ms] ease-brand motion-reduce:transition-none ${on ? "scale-y-0" : ""}`} />
                </svg>
              </button>
            </h3>
            <div
              id={`kat-open-panel-${i}`}
              role="region"
              aria-labelledby={`kat-open-btn-${i}`}
              inert={!on}
              className={`grid transition-[grid-template-rows] duration-[320ms] ease-brand motion-reduce:transition-none ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <dl className="m-0 grid gap-3 px-[clamp(14px,2.4vw,22px)] pb-5 min-[641px]:pl-[calc(clamp(14px,2.4vw,22px)+52px)]">
                  <div className="grid gap-1">
                    <dt className={small}>{open.labels.today}</dt>{" "}
                    <dd className="m-0 text-[15.5px]">
                      {item.today} <Psd3Text text={item.refs} template={template} />
                    </dd>
                  </div>
                  <div className="grid gap-1">
                    <dt className={small}>{open.labels.gap}</dt>{" "}
                    <dd className="m-0 text-[15.5px]">{item.gap}</dd>
                  </div>
                  <div className="grid justify-items-start gap-1.5">
                    <dt className={small}>{open.labels.edge}</dt>{" "}
                    <dd className="m-0 border-[1.5px] border-ink bg-ink px-[9px] py-[4px] font-mono text-[11px] tracking-[0.08em] text-paper uppercase">{item.edge}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
