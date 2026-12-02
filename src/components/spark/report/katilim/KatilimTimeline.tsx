"use client";

import { useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { KatilimTimelineProps } from "@/types/content";

type Filter = "all" | "new" | "state" | "takeover";
const FILTERS: Filter[] = ["all", "new", "state", "takeover"];
const chip = "inline-block border-[1.5px] border-current px-[7px] py-[3px] font-mono text-[10.5px] tracking-[0.08em] whitespace-nowrap uppercase";

/**
 * 03 Zaman çizelgesi: KYC raporunun dikey çizelgesi (sol Ink çizgi, kare
 * nokta), tek kolon, on iki olay. Devir olayları Flare nokta, diğerleri
 * Ink. Üstteki dört çip filtreler: seçilmeyen olaylar soluklaşır, kaybolmaz.
 */
export default function KatilimTimeline({ table, template }: KatilimTimelineProps) {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <>
      <div role="group" className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`min-h-11 border-[1.5px] border-ink px-3.5 py-2 font-mono text-[12px] tracking-[0.08em] uppercase transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${filter === f ? "bg-ink text-paper" : "bg-white"}`}
          >
            {table.filters[f]}
          </button>
        ))}
      </div>
      <ol className="m-0 ml-1.5 grid list-none border-l-2 border-ink p-0">
        {table.events.map((e, i) => {
          const dim = filter !== "all" && e.tag !== filter;
          return (
            <li
              key={i}
              className={`relative grid grid-cols-1 items-baseline gap-1.5 border-b border-rule py-[15px] pl-[26px] transition-opacity duration-[320ms] ease-brand before:absolute before:top-[21px] before:-left-[7px] before:size-3 before:border-2 before:border-ink before:content-[''] motion-reduce:transition-none min-[701px]:grid-cols-[150px_1fr_auto] min-[701px]:gap-5 ${e.tag === "takeover" ? "before:bg-flare" : "before:bg-ink"} ${dim ? "opacity-30" : ""}`}
            >
              <span className="font-mono text-[12.5px] tracking-[0.06em] uppercase">{e.date}</span>{" "}
              <span className="min-w-0 text-[16px]">
                {e.text} <Psd3Text text={e.refs} template={template} />
              </span>{" "}
              <span className={`${chip} justify-self-start ${e.tag === "takeover" ? "text-ink" : e.tag === "state" ? "text-ink" : "text-stone"}`}>{table.filters[e.tag]}</span>
            </li>
          );
        })}
      </ol>
    </>
  );
}
