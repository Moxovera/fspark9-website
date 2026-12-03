"use client";

import { useState } from "react";
import KatilimCalcTag from "@/components/spark/report/katilim/KatilimCalcTag";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import RetailCampDot, { campFill } from "@/components/spark/report/retail/RetailCampDot";
import { useInView } from "@/hooks/useReveal";
import type { RetailMapProps } from "@/types/content";

/** Çap (px): alan sayıyla orantılı (yarıçap karekökle); sayısı olmayan kesik halka en küçüğü. */
const diameter = (size: number | null) => (size ? Math.round(26 + 14 * Math.sqrt(size)) : 26);

/**
 * 01 Cephe hattı (prototip `.map`): beş kamp, masaüstünde soldan sağa beş
 * kolon, dar ekranda yukarıdan aşağıya beş şerit. Her oyuncu bir daire
 * (düğme); sayısı olmayan kesik halka. Daireye dokununca ya da klavyeyle
 * seçince kart açılır: masaüstünde sağda yapışkan panel, dar ekranda
 * haritanın altında. İlk görünüşte daireler küçükten büyüğe bir kez
 * büyür (kat-grow). "Sadece yeni gelenler" beş oyuncuyu parlak bırakır,
 * diğerlerini soluklaştırır. Ekran okuyucu için yanında görünmez tablo.
 */
export default function RetailMap({ map, calcLabel, template }: RetailMapProps) {
  const [sel, setSel] = useState(map.players[0].key);
  const [newOnly, setNewOnly] = useState(false);
  const { ref, seen } = useInView<HTMLDivElement>(0.25);
  const player = map.players.find((p) => p.key === sel) ?? map.players[0];
  const campName = Object.fromEntries(map.camps.map((c) => [c.key, c.name]));
  // Büyüme sırası: en küçük daire önce.
  const order = [...map.players].sort((a, b) => (a.size ?? 0) - (b.size ?? 0)).map((p) => p.key);

  return (
    <div className="mt-14 border-t-2 border-ink pt-7">
      <div className="mb-3.5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="m-0 mb-2.5 font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em]">{map.title}</h3>
          <p className="m-0 max-w-[62ch] text-[14px] leading-[1.5] text-stone">{map.intro}</p>
        </div>
        <button
          type="button"
          aria-pressed={newOnly}
          onClick={() => setNewOnly((v) => !v)}
          className={`min-h-11 border-[1.5px] border-ink px-4 py-2.5 font-mono text-[12px] font-medium tracking-[0.08em] uppercase transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${newOnly ? "bg-ink text-paper" : "bg-transparent"}`}
        >
          {map.newButton}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-7 min-[1001px]:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <div ref={ref} data-wait={seen ? undefined : ""} role="group" aria-label={map.title} className="grid grid-cols-1 border-t-2 border-ink min-[761px]:grid-cols-5">
            {map.camps.map((camp) => (
              <div
                key={camp.key}
                className="flex flex-row flex-wrap items-start justify-start gap-3.5 border-b border-rule px-2.5 pt-4 pb-5 last:border-b-0 min-[761px]:flex-col min-[761px]:flex-nowrap min-[761px]:items-center min-[761px]:border-r min-[761px]:border-b-0 min-[761px]:last:border-r-0"
              >
                <div className="basis-full self-stretch min-[761px]:min-h-[92px] min-[761px]:basis-auto">
                  <b className="block font-display text-[16px] leading-[1.15] font-bold">{camp.name}</b>
                  <span className="mt-1 block text-[13px] leading-[1.35] text-stone">{camp.text}</span>
                </div>
                {map.players
                  .filter((p) => p.camp === camp.key)
                  .map((p) => {
                    const d = diameter(p.size);
                    const dim = newOnly && !p.newcomer;
                    return (
                      <button
                        key={p.key}
                        type="button"
                        aria-pressed={p.key === sel}
                        onClick={() => setSel(p.key)}
                        className={`group flex min-h-11 min-w-11 shrink-0 flex-col items-center gap-1.5 p-1 text-center transition-opacity duration-[240ms] ease-brand motion-reduce:transition-none ${dim ? "opacity-[0.22]" : ""}`}
                      >
                        <span
                          className={`kat-grow block shrink-0 rounded-full ${p.size ? campFill[p.camp] : "border-2 border-dashed border-stone bg-transparent"}`}
                          style={{ width: d, height: d, ["--i" as string]: order.indexOf(p.key) }}
                        />
                        <span className="max-w-[12ch] text-[13px] leading-[1.2] font-bold underline-offset-[3px] group-aria-pressed:underline">{p.name}</span>
                        <span className="max-w-[14ch] text-[12px] leading-[1.25] text-stone">{p.label}</span>
                      </button>
                    );
                  })}
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-x-[18px] gap-y-2 text-[13px] text-stone">
            {map.camps.map((c) => (
              <span key={c.key} className="inline-flex items-center gap-1.5">
                <RetailCampDot camp={c.key} /> {c.name}
              </span>
            ))}
          </div>
          {newOnly && <p className="mt-4 mb-0 font-bold">{map.newLine}</p>}

          <div className="sr-only">
            <table>
              <caption>{map.title}</caption>
              <thead>
                <tr>
                  <th scope="col">{map.columns.player}</th>
                  <th scope="col">{map.columns.camp}</th>
                  <th scope="col">{map.columns.label}</th>
                  <th scope="col">{map.columns.line}</th>
                </tr>
              </thead>
              <tbody>
                {map.players.map((p) => (
                  <tr key={p.key}>
                    <th scope="row">{p.name}</th>
                    <td>{campName[p.camp]}</td>
                    <td>{p.label}</td>
                    <td>{p.line}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside aria-live="polite" className="self-start border-t-2 border-ink bg-white p-[22px] min-[1001px]:sticky min-[1001px]:top-[100px]">
          <p className="m-0 mb-2 font-mono text-[12px] font-medium tracking-[0.08em] text-stone uppercase">{campName[player.camp]}</p>
          <h3 className="m-0 mb-1 font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em]">{player.name}</h3>
          <div className="text-[14px] leading-[1.5] text-stone">
            {player.label}
            {player.refs && (
              <>
                {" "}
                <Psd3Text text={player.refs} template={template} />
              </>
            )}
            {player.calc && (
              <>
                {" "}
                <KatilimCalcTag label={calcLabel} />
              </>
            )}
          </div>
          <p className="mt-2.5 mb-0 text-[15px]">
            <Psd3Text text={player.line} template={template} />
          </p>
          {player.calcNote && (
            <p className="mt-2.5 mb-0 text-[14px] leading-[1.5] text-stone">
              <Psd3Text text={player.calcNote} template={template} />
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
