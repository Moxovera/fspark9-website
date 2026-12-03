"use client";

import { useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { RetailBarsProps } from "@/types/content";

/** Ortak yüzde ekseni: 0 ile 4,5 arası. */
const MAX = 4.5;
const pos = (v: number) => (v / MAX) * 100;

/**
 * 03 Vitrin ve vitrin arkası (prototip `.bars`): altı bankanın yeni
 * müşteriye kampanya faizi, Flare yatay çubuk. Üç kesik referans çizgisi:
 * ECB ve Trade Republic aynı yerde (2,50, tek çizgi, iki satır etiket),
 * piyasa ortalaması 1,81 (etiket çizginin solunda). "Kampanya bitince"
 * basılınca çubuklar bir kez kayarak kampanya sonrası faize iner ve Ink
 * olur, sürenin yerine "kampanya sonrası" yazar; tekrar basınca geri
 * çıkar. Revolut'un notu sadece kampanya sonrası modda görünür.
 */
export default function RetailBars({ bars, template }: RetailBarsProps) {
  const [post, setPost] = useState(false);
  const [ecb, tr, avg] = bars.refLines;

  return (
    <div className="mt-14">
      <div className="mb-3.5 flex flex-wrap items-end justify-between gap-4">
        <h3 className="m-0 font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em]">{bars.title}</h3>
        <button
          type="button"
          aria-pressed={post}
          onClick={() => setPost((v) => !v)}
          className={`min-h-11 border-[1.5px] border-ink px-4 py-2.5 font-mono text-[12px] font-medium tracking-[0.08em] uppercase transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${post ? "bg-ink text-paper" : "bg-transparent"}`}
        >
          {bars.button}
        </button>
      </div>

      <div className="relative pt-[76px] min-[641px]:pt-[52px]">
        {/* Referans çizgileri: etiket kolonunun sağındaki izde. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 left-0 min-[641px]:left-[200px]">
          <div className="absolute inset-y-0 border-l-[1.5px] border-dashed border-ink" style={{ left: `${pos(2.5)}%` }} />
          <div className="absolute inset-y-0 border-l-[1.5px] border-dashed border-ink" style={{ left: `${pos(1.81)}%` }} />
          <span
            className="absolute top-0 bg-paper pr-1 pl-1.5 font-mono text-[11px] leading-[1.3] font-medium tracking-[0.06em] uppercase"
            style={{ left: `${pos(2.5)}%`, maxWidth: `${100 - pos(2.5)}%` }}
          >
            {ecb}
            <br />
            {tr}
          </span>
          <span
            className="absolute top-0 bg-paper pr-3 text-right font-mono text-[11px] leading-[1.3] font-medium tracking-[0.06em] uppercase"
            style={{ right: `${100 - pos(1.81)}%`, maxWidth: `${pos(1.81)}%` }}
          >
            {avg}
          </span>
        </div>
        {/* Ekran okuyucu referans çizgilerini düz metin olarak okur. */}
        <p className="sr-only">
          {ecb}, {tr}, {avg}
        </p>

        {bars.rows.map((r) => {
          const v = post ? r.after : r.promo;
          const w = pos(v);
          const inside = w > 78;
          const qual = post && (r.afterQual || r.afterNote);
          return (
            <div key={r.bank} className="relative grid grid-cols-1 items-center border-t border-rule py-2 min-[641px]:grid-cols-[200px_minmax(0,1fr)]">
              <div className="pb-1.5 min-[641px]:pr-3.5 min-[641px]:pb-0">
                <b className="block text-[16px]">
                  {r.bank}
                  {r.sub && <span className="text-[13px] font-normal text-stone"> ({r.sub})</span>}
                </b>{" "}
                <span className="text-[13px] text-stone">
                  {post ? bars.afterLabel : r.term} <Psd3Text text={r.refs} template={template} />
                </span>
              </div>
              <div className="relative h-[30px]">
                <div
                  className={`absolute inset-y-0 left-0 transition-[width,background-color] duration-[480ms] ease-brand motion-reduce:transition-none ${post ? "bg-ink" : "bg-flare"}`}
                  style={{ width: `${w}%` }}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 font-display text-[15px] font-bold whitespace-nowrap transition-[left] duration-[480ms] ease-brand motion-reduce:transition-none"
                  style={inside ? { left: "auto", right: `${100 - w}%`, paddingRight: 8 } : { left: `${w}%`, paddingLeft: 8 }}
                >
                  {post ? r.afterText : r.promoText}
                  {qual && (
                    <span className="ml-1.5 font-sans text-[12px] font-normal text-stone max-[640px]:hidden">
                      {r.afterQual && `(${r.afterQual})`} {r.afterNote} {r.afterNoteRefs && <Psd3Text text={r.afterNoteRefs} template={template} />}
                    </span>
                  )}
                </div>
              </div>
              {qual && (
                <p className="m-0 mt-1 text-[12px] text-stone min-[641px]:col-start-2 min-[641px]:hidden">
                  {r.afterQual && `(${r.afterQual})`} {r.afterNote} {r.afterNoteRefs && <Psd3Text text={r.afterNoteRefs} template={template} />}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {bars.notes.map((n) => (
        <p key={n} className="mt-2.5 mb-0 text-[14px] leading-[1.5] text-stone">
          <Psd3Text text={n} template={template} />
        </p>
      ))}
    </div>
  );
}
