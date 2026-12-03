"use client";

import { useId, useState, type KeyboardEvent } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { formatEuro } from "@/lib/poolMath";
import type { RetailCalcProps } from "@/types/content";

const MIN = 1000;
const MAX = 100000;
const STEP = 1000;
const PAGE = 10000;
const START = 20000;
/** Bu tutarın üstünde dördüncü çubuğun altında kampanya sınırı uyarısı çıkar. */
const CAP = 25000;

/**
 * 03 Sadakatin bedeli (prototip `.calcbox`): tutar kaydırıcısı (1.000 ile
 * 100.000 euro, adım 1.000; PageUp/PageDown 10.000) ve dört davranışın
 * bir yıllık faiz geliri. Çubuk uzunluğu gelirle orantılı (en yüksek oran
 * tam boy), en uzunu Flare, diğerleri Ink; sıfır olan sadece "0 €" ile
 * görünür. Tutar = tutar × oran, tam euroya yuvarlanır. Sonuçlar ekran
 * okuyucuya tek cümle olarak okunur. Tutar hiçbir yere kaydedilmez.
 */
export default function RetailCalc({ calc, locale, template }: RetailCalcProps) {
  const [amount, setAmount] = useState(START);
  const id = useId();
  const top = Math.max(...calc.rows.map((r) => r.rate));
  const best = calc.rows.findIndex((r) => r.rate === top);
  const income = (rate: number) => Math.round((amount * rate) / 100);
  const eur = (n: number) => formatEuro(locale, n);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "PageUp" && e.key !== "PageDown") return;
    e.preventDefault();
    setAmount((a) => Math.min(MAX, Math.max(MIN, a + (e.key === "PageUp" ? PAGE : -PAGE))));
  };

  return (
    <div className="my-14 grid grid-cols-1 gap-9 border-t-2 border-ink bg-white p-[22px] min-[821px]:grid-cols-[300px_minmax(0,1fr)] min-[821px]:p-7">
      <div>
        <h3 className="m-0 mb-2.5 font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em]">{calc.title}</h3>
        <p className="m-0 text-[14px] leading-[1.5] text-stone">{calc.intro}</p>
        <label htmlFor={id} className="mt-5 block font-mono text-[12px] font-medium tracking-[0.08em] text-stone uppercase">
          {calc.amountLabel}
        </label>
        <div className="mt-1.5 mb-[18px] font-display text-[clamp(40px,5vw,64px)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap tabular-nums">{eur(amount)}</div>
        <input
          id={id}
          type="range"
          min={MIN}
          max={MAX}
          step={STEP}
          value={amount}
          aria-valuetext={eur(amount)}
          onChange={(e) => setAmount(Number(e.target.value))}
          onKeyDown={onKeyDown}
          className="h-11 w-full bg-transparent accent-ink"
        />
      </div>
      <div>
        <p aria-live="polite" className="sr-only">
          {`${eur(amount)}: ${calc.rows.map((r) => `${r.label} ${eur(income(r.rate))}`).join(", ")}.`}
        </p>
        {calc.rows.map((r, i) => (
          <div key={r.label} className="border-t border-rule py-3 first:border-t-0 first:pt-0">
            <div className="flex items-baseline justify-between gap-3">
              <b className="text-[16px]">{r.label}</b>{" "}
              <span className="whitespace-nowrap">
                <span className="font-display text-[24px] font-extrabold tabular-nums">{eur(income(r.rate))}</span>{" "}
                <span className="ml-1 font-mono text-[12px] font-medium text-stone">{r.rateText}</span>
              </span>
            </div>
            <div aria-hidden="true" className="mt-2 mb-1.5 h-3 bg-paper">
              <div
                className={`h-full transition-[width] duration-[240ms] ease-brand motion-reduce:transition-none ${i === best ? "bg-flare" : "bg-ink"}`}
                style={{ width: `${(r.rate / top) * 100}%` }}
              />
            </div>
            <div className="text-[14px] leading-[1.5] text-stone">
              {r.note}
              {r.refs && (
                <>
                  {" "}
                  <Psd3Text text={r.refs} template={template} />
                </>
              )}
            </div>
            {i === best && amount > CAP && (
              <p className="mt-1.5 mb-0 border-l-[3px] border-ink bg-paper px-3 py-2 text-[14px]">
                <Psd3Text text={calc.warn} template={template} />
              </p>
            )}
          </div>
        ))}
        {calc.notes.map((n, i) => (
          <p key={n} className={`mt-3 mb-0 ${i === 0 ? "text-[14px] leading-[1.5] text-stone" : "font-bold"}`}>
            <Psd3Text text={n} template={template} />
          </p>
        ))}
      </div>
    </div>
  );
}
