"use client";

import { useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useTabs } from "@/components/spark/report/psd3/useTabs";
import type { KatilimBridgeProps } from "@/types/content";

/**
 * 06 Köprünün yönü: üç ülkeli anahtar. Altında iki kutu (Banka, Birikim
 * ürünü) ve aralarında ok; ülke seçilince ok o ülkenin yönünde bir kez
 * çizilir (kat-arrow). Almanya ve Brezilya'da bankadan birikime, Türkiye'de
 * birikimden bankaya; Türkiye'de ok Flare, diğerlerinde Ink. Varsayılan
 * Almanya.
 */
export default function KatilimBridge({ bridge, template }: KatilimBridgeProps) {
  const [run, setRun] = useState(0);
  const tabs = useTabs(bridge.countries.length, 0, () => setRun((r) => r + 1));
  const c = bridge.countries[tabs.index];
  const box = "grid min-h-[84px] min-w-0 place-content-center border-2 border-ink bg-white px-3 py-4 text-center font-display text-[clamp(17px,2vw,21px)] font-extrabold tracking-[-0.015em]";

  return (
    <div className="grid gap-5">
      <div role="tablist" aria-label={bridge.title} className="flex flex-wrap">
        {bridge.countries.map((k, i) => (
          <button
            key={k.key}
            ref={tabs.setRef(i)}
            type="button"
            role="tab"
            id={`kat-bridge-tab-${k.key}`}
            aria-selected={i === tabs.index}
            aria-controls="kat-bridge-panel"
            tabIndex={i === tabs.index ? 0 : -1}
            onClick={() => tabs.select(i)}
            onKeyDown={(e) => tabs.onKeyDown(e, i)}
            className={`-mr-[1.5px] min-h-11 border-[1.5px] border-ink px-4 py-2 font-mono text-[12px] tracking-[0.08em] uppercase transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${i === tabs.index ? "bg-ink text-paper" : "bg-white"}`}
          >
            {k.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="kat-bridge-panel" aria-labelledby={`kat-bridge-tab-${c.key}`} className="grid gap-4">
        <div className="grid max-w-[620px] grid-cols-[minmax(0,1fr)_minmax(64px,140px)_minmax(0,1fr)] items-start">
          <div className="grid gap-2">
            <div className={box}>{bridge.bank}</div>
          </div>
          <svg key={`${c.key}-${run}`} viewBox="0 0 140 84" aria-hidden="true" className="h-[84px] w-full">
            <g className={c.reverse ? "stroke-flare" : "stroke-ink"} fill="none" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
              <path d={c.reverse ? "M128 42 H12" : "M12 42 H128"} pathLength={1} className="kat-arrow" />
              <path d={c.reverse ? "M26 30 L12 42 L26 54" : "M114 30 L128 42 L114 54"} className="kat-arrow-head" />
            </g>
          </svg>
          <div className="grid gap-2">
            <div className={box}>{bridge.saving}</div>
            <span className="text-center font-mono text-[11.5px] tracking-[0.06em] text-stone uppercase">{c.product}</span>
          </div>
        </div>
        <p className="m-0 max-w-[72ch] text-[15.5px]">
          {c.line} <Psd3Text text={c.refs} template={template} />
        </p>
      </div>
    </div>
  );
}
