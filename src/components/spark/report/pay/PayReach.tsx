"use client";

import { useGrow } from "@/hooks/useGrow";
import type { PayReachProps } from "@/types/content";

/**
 * 01 "Düğme var ama basan az" (prototip `.tw`): dört yöntem, her birinde
 * iki çubuk. Ink mağazaların kaçında olduğu, Flare ciro payı; ikisi de
 * 0 ile 100 arasındaki ortak eksende. Görünür olunca bir kez büyür.
 */
export default function PayReach({ reach }: PayReachProps) {
  const { ref, on } = useGrow<HTMLUListElement>("reach");
  const legend = [
    { label: reach.shopsLabel, swatch: "bg-ink" },
    { label: reach.salesLabel, swatch: "bg-flare outline-[1.5px] outline-ink" },
  ];
  return (
    <>
      <div className="mt-4 flex flex-wrap gap-x-[18px] gap-y-2 text-[13px] text-stone">
        {legend.map((l) => (
          <span key={l.label} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className={`size-3 ${l.swatch}`} />
            {l.label}
          </span>
        ))}
      </div>
      <ul ref={ref} className="m-0 list-none p-0">
        {reach.rows.map((r) => (
          <li key={r.label} className="grid grid-cols-1 items-center gap-1 border-b border-rule py-3 min-[761px]:grid-cols-[230px_minmax(0,1fr)] min-[761px]:gap-3.5">
            <b>{r.label}</b>{" "}
            <div className="flex min-w-0 flex-col gap-[5px]">
              {[
                { name: reach.shopsLabel, value: r.shops, text: r.shopsText, bar: "bg-ink" },
                { name: reach.salesLabel, value: r.sales, text: r.salesText, bar: "bg-flare outline-[1.5px] outline-ink" },
              ].map((b) => (
                <div key={b.name} className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    data-grow={on ? "on" : "off"}
                    className={`uk-grow uk-grow-w block h-4 flex-none ${b.bar}`}
                    style={{ width: `calc(min(80%, 100% - 78px) * ${b.value} / 100)` }}
                  />
                  <span className="flex-none font-display text-[19px] font-extrabold whitespace-nowrap">
                    <span className="sr-only">{b.name} </span>
                    {b.text}
                  </span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
