"use client";

import { useGrow } from "@/hooks/useGrow";
import type { PayBarsProps } from "@/types/content";

/**
 * Tek çubuklu yatay grafik (prototip `.pr`): 01'in on bir ödeme yöntemi,
 * 02'nin beş nedeni. Çubuklar sıfırdan ölçekli; tam boy, izin %80'i ya da
 * dar ekranda sayıya 78px kalan genişlik (oran her genişlikte aynı).
 * `highlight` Flare, gerisi Ink. Görünür olunca bir kez büyür (uk-grow).
 */
export default function PayBars({ bars, max }: PayBarsProps) {
  const { ref, on } = useGrow<HTMLUListElement>("pay");
  return (
    <ul ref={ref} className="m-0 list-none p-0">
      {bars.map((b) => (
        <li key={b.label} className="grid grid-cols-1 items-center gap-1 py-[7px] min-[761px]:grid-cols-[230px_minmax(0,1fr)] min-[761px]:gap-3.5">
          <b>{b.label}</b>{" "}
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              aria-hidden="true"
              data-grow={on ? "on" : "off"}
              className={`uk-grow uk-grow-w block h-[26px] flex-none ${b.highlight ? "bg-flare" : "bg-ink"}`}
              style={{ width: `calc(min(80%, 100% - 78px) * ${b.value} / ${max})` }}
            />
            <span className="flex-none font-display text-[19px] font-extrabold whitespace-nowrap">{b.text}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
