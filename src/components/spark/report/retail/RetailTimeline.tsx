"use client";

import { useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { RetailTag, RetailTimelineProps } from "@/types/content";

type Filter = "all" | RetailTag;
const FILTERS: Filter[] = ["all", "move", "response", "rule", "rival"];

/**
 * 06 Trade Republic cephesi (prototip `.tl`): dikey çizelge, tek kolon,
 * on altı olay. Tarihin yanında etiket çipi; Hamle olayları Flare kare,
 * diğerleri Ink. Üstteki beş çip filtreler: seçilmeyen olaylar
 * soluklaşır, kaybolmaz.
 */
export default function RetailTimeline({ front, template }: RetailTimelineProps) {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <>
      <div role="group" className="mb-[26px] flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`min-h-11 border-[1.5px] border-ink px-4 py-2.5 font-mono text-[12px] font-medium tracking-[0.08em] uppercase transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${filter === f ? "bg-ink text-paper" : "bg-transparent"}`}
          >
            {front.filters[f]}
          </button>
        ))}
      </div>
      <ol className="m-0 mb-12 ml-1.5 max-w-[820px] list-none border-l-2 border-ink p-0 pl-[26px]">
        {front.events.map((e, i) => (
          <li
            key={i}
            className={`relative pb-[22px] transition-opacity duration-[240ms] ease-brand before:absolute before:top-1.5 before:-left-[33px] before:size-3 before:content-[''] motion-reduce:transition-none ${e.tag === "move" ? "before:bg-flare before:outline-2 before:outline-ink" : "before:bg-ink"} ${filter !== "all" && filter !== e.tag ? "opacity-25" : ""}`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[12px] font-medium tracking-[0.08em] uppercase">{e.date}</span>{" "}
              <span className="border border-ink px-1.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.06em] uppercase">{front.filters[e.tag]}</span>
            </div>
            <p className="mt-1 mb-0">
              {e.text} <Psd3Text text={e.refs} template={template} />
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}
