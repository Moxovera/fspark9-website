"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { nextTab } from "@/components/spark/report/psd3/tabKeys";
import type { RetailLadderProps } from "@/types/content";

const rungStyle = {
  y: "on-ink border-ink bg-ink text-paper",
  p: "border-dashed border-ink text-ink",
  n: "border-rule text-stone",
} as const;

/**
 * 04 Merdiven (prototip `.lad`): üstte oyuncu düğmeleri (radyo grubu, ok
 * tuşlarıyla gezilir; dar ekranda satır kendi içinde yatay kayar), altta
 * alttan üste altı basamak. Var: Ink dolgu, ad Paper. Plan: kesik çerçeve
 * ve küçük tarih. Yok: soluk çerçeve. Kaynak işaretleri basamağın sağında.
 * Oyuncu seçilince basamaklar alttan üste bir kez yanar (rt-rung, liste
 * oyuncuya göre yeniden kurulur). Varsayılan Sparkasse.
 */
export default function RetailLadder({ ladder, template }: RetailLadderProps) {
  const [sel, setSel] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const player = ladder.players[sel];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = nextTab(e.key, i, ladder.players.length);
    if (next === null) return;
    e.preventDefault();
    setSel(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="mt-[72px] border-t-2 border-ink pt-7">
      <h3 className="m-0 mb-2.5 font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em]">{ladder.title}</h3>
      <p className="m-0 max-w-[62ch] text-[14px] leading-[1.5] text-stone">{ladder.intro}</p>
      <div role="radiogroup" aria-label={ladder.title} className="my-[18px] mb-[26px] flex gap-2 overflow-x-auto overscroll-x-contain pb-1.5 [scrollbar-width:thin]">
        {ladder.players.map((p, i) => (
          <button
            key={p.name}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={i === sel}
            tabIndex={i === sel ? 0 : -1}
            onClick={() => setSel(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`min-h-11 flex-none border-[1.5px] border-ink px-4 py-2.5 text-[15px] font-bold whitespace-nowrap transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${i === sel ? "bg-ink text-paper" : "bg-transparent"}`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <ol key={sel} aria-label={player.name} className="m-0 flex max-w-[760px] list-none flex-col-reverse gap-2 p-0">
        {ladder.rungs.map((rung, i) => {
          const st = player.steps[i];
          const note = player.notes[i];
          const r = player.refs[i];
          return (
            <li
              key={rung}
              className={`rt-rung flex min-h-[52px] max-w-[620px] items-center justify-between gap-2.5 border-[1.5px] px-4 py-2 ${rungStyle[st]}`}
              style={{ marginLeft: `${i * 5}%`, ["--i" as string]: i }}
            >
              <span>
                <b className="text-[16px]">{rung}</b>
                {note && (
                  <>
                    {" "}
                    <small className="ml-1 font-mono text-[12px] tracking-[0.06em] uppercase">{note}</small>
                  </>
                )}
              </span>
              {r && (
                <span className="text-right">
                  <Psd3Text text={r} template={template} />
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-6 mb-0 max-w-[62ch] font-bold">{ladder.always}</p>
    </div>
  );
}
