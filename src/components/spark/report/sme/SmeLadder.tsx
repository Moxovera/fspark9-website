"use client";

import { useState, type ReactNode } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useInView } from "@/hooks/useReveal";
import { formatEuro } from "@/lib/poolMath";
import type { SmeLender, SmeLadderProps, SmeTerm } from "@/types/content";

const mono = "font-mono font-medium tracking-[0.08em] uppercase";
const label = `${mono} text-[11.5px]`;
const MIN = 1_000;
const MAX = 5_000_000;
const START = 80_000;
/** Logaritmik kaydırıcının durakları: her onluğun 1, 1,5, 2 ... 9 katı, 1.000 ile 5.000.000 arası. */
const STEPS = [3, 4, 5, 6].flatMap((e) => [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9].map((s) => s * 10 ** e)).filter((v) => v <= MAX);
const TERMS: SmeTerm[] = ["12", "60"];
/** Eksendeki yeri, 0 ile 1. */
const pos = (v: number) => (Math.log10(Math.min(MAX, Math.max(MIN, v))) - Math.log10(MIN)) / (Math.log10(MAX) - Math.log10(MIN));
const pct = (v: number) => `${(pos(v) * 100).toFixed(2)}%`;

type State = "lit" | "dim" | "open";
const stateOf = (p: SmeLender, amount: number, term: SmeTerm): State => (p.fits === null ? "open" : amount >= p.min && amount <= p.max && p.fits.includes(term) ? "lit" : "dim");

function Rows({ labels, values, template }: { labels: SmeLadderProps["gap"]["rowLabels"]; values: Record<keyof SmeLadderProps["gap"]["rowLabels"], string>; template: string }) {
  return (
    <dl className="m-0 grid gap-2.5">
      {(["amount", "term", "price", "money"] as const).map((k) => (
        <div key={k} className="grid gap-0.5 border-t border-rule pt-2">
          <dt className={`${mono} text-[10.5px] text-stone`}>{labels[k]}</dt>{" "}
          <dd className="m-0 text-[14.5px] leading-[1.45]">
            <Psd3Text text={values[k]} template={template} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * 06 Kaan'ın 80.000'i, ikinci tur: logaritmik tutar kaydırıcısı (1.000 ile
 * 5.000.000 euro) ve vade anahtarı (12 ya da 60 ay). Her kredi veren kendi
 * tutar aralığı kadar çubuk; kaydırıcının değeri merdiveni dikey Flare
 * çizgiyle keser. Tutarı ve vadeyi karşılayan Ink, karşılamayan soluk,
 * vadesi açıklanmamış olan kesik çizgili (ne yanar ne söner). En altta
 * sabit Sparkasse ve KfW şeridi, sağda sabit YouLend kartı. Çubuklar
 * ekrana girince bir kez uzar (`sme-bar`); reduced-motion'da hareketsiz.
 */
export default function SmeLadder({ gap, locale, template }: SmeLadderProps) {
  const [step, setStep] = useState(STEPS.indexOf(START));
  const [term, setTerm] = useState<SmeTerm>("12");
  const { ref, seen } = useInView<HTMLDivElement>(0.3);
  const amount = STEPS[step];
  const value = formatEuro(locale, amount);

  const tag = (s: State): ReactNode => (s === "open" ? <span className={`${mono} text-[10px] text-stone`}>{gap.undisclosed}</span> : null);

  return (
    <div className="grid gap-[clamp(20px,3vw,32px)]">
      <div className="grid grid-cols-1 items-end gap-5 min-[761px]:grid-cols-[minmax(0,1fr)_auto]">
        <div className="grid min-w-0 gap-2">
          <label htmlFor="sme-amount" className={label}>
            {gap.amountLabel}
          </label>
          <span aria-hidden="true" className="font-display text-[clamp(40px,5vw,64px)] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
            {value}
          </span>
          <input
            id="sme-amount"
            type="range"
            min={0}
            max={STEPS.length - 1}
            step={1}
            value={step}
            aria-valuetext={value}
            onChange={(e) => setStep(Number(e.target.value))}
            className="min-h-11 w-full accent-ink"
          />
        </div>
        <div role="group" aria-label={gap.termLabel} className="grid gap-2">
          <span aria-hidden="true" className={label}>
            {gap.termLabel}
          </span>
          <div className="flex">
            {TERMS.map((t, i) => (
              <button
                key={t}
                type="button"
                aria-pressed={t === term}
                onClick={() => setTerm(t)}
                className={`min-h-11 border-2 border-ink px-4 py-2 text-[15px] font-bold ${i > 0 ? "-ml-[2px]" : ""} ${t === term ? "bg-ink text-paper" : "bg-white"}`}
              >
                {gap.terms[t]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 min-[981px]:grid-cols-[minmax(0,1fr)_260px]">
        {/* Merdiven: isim sütunu (dar ekranda 0, isim çubuğun üstünde) + logaritmik eksen. */}
        <div ref={ref} aria-hidden="true" className="relative min-w-0 border-t-2 border-ink bg-white p-[clamp(14px,2vw,20px)] [--name:0px] min-[641px]:[--name:110px]">
          <div className="relative grid gap-3">
            {gap.players.map((p) => {
              const s = stateOf(p, amount, term);
              return (
                <div key={p.key} className="grid grid-cols-[var(--name)_minmax(0,1fr)] items-center gap-y-1">
                  <span className="relative z-10 col-start-2 flex flex-wrap items-baseline gap-x-2 justify-self-start bg-white pr-1 text-[14px] font-bold min-[641px]:col-start-1 min-[641px]:row-start-1">
                    {p.name} {tag(s)}
                  </span>
                  <span className="relative col-start-2 h-7 bg-paper min-[641px]:row-start-1">
                    <span
                      key={String(seen)}
                      data-wait={seen ? undefined : ""}
                      className={`sme-bar absolute inset-y-0 transition-[background-color,opacity] duration-200 ease-brand motion-reduce:transition-none ${
                        s === "lit" ? "bg-ink" : s === "dim" ? "bg-rule" : "border-2 border-dashed border-ink"
                      }`}
                      style={{
                        left: pct(p.min),
                        width: `calc(${pct(p.max)} - ${pct(p.min)})`,
                      }}
                    />
                  </span>
                </div>
              );
            })}
            <div className="grid grid-cols-[var(--name)_minmax(0,1fr)]">
              <span className="relative z-10 col-start-2 bg-rule px-2.5 py-1.5 text-[13px] leading-[1.35]">{gap.baseline}</span>
            </div>
            {/* Eksen */}
            <div className="grid grid-cols-[var(--name)_minmax(0,1fr)]">
              <span className="relative col-start-2 h-4">
                {gap.ticks.map((t, i) => (
                  <span
                    key={t.at}
                    className={`absolute top-0 font-mono text-[10.5px] whitespace-nowrap text-stone ${i === 0 ? "" : i === gap.ticks.length - 1 ? "-translate-x-full" : "-translate-x-1/2"} ${i > 0 && i < gap.ticks.length - 1 ? "max-[480px]:hidden" : ""}`}
                    style={{ left: pct(t.at) }}
                  >
                    {t.label}
                  </span>
                ))}
              </span>
            </div>
            {/* Kaydırıcının değeri: bütün merdiveni kesen Flare çizgi. */}
            <span
              className="pointer-events-none absolute -top-1 bottom-5 w-[3px] -translate-x-1/2 bg-flare transition-[left] duration-150 ease-brand motion-reduce:transition-none"
              style={{
                left: `calc(var(--name) + (100% - var(--name)) * ${pos(amount).toFixed(4)})`,
              }}
            />
          </div>
        </div>

        <article className="grid min-w-0 content-start gap-3 border-t-4 border-ink bg-white p-[clamp(16px,2vw,20px)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="m-0 font-display text-[20px] leading-[1.15] font-extrabold tracking-[-0.015em]">{gap.youlend.name}</h3>{" "}
            <span className={`${mono} bg-paper px-1.5 py-0.5 text-[10px]`}>{gap.youlend.tag}</span>
          </div>
          <Rows labels={gap.rowLabels} values={gap.youlend} template={template} />
        </article>
      </div>

      <p aria-live="polite" className="m-0 max-w-[48ch] font-display text-[clamp(21px,2.4vw,28px)] leading-[1.2] font-bold tracking-[-0.02em]">
        {gap.lines[term]}
      </p>

      <div className="grid grid-cols-1 gap-4 min-[641px]:grid-cols-2 min-[1081px]:grid-cols-4">
        {gap.players.map((p) => {
          const s = stateOf(p, amount, term);
          return (
            <article
              key={p.key}
              className={`grid min-w-0 content-start gap-3 p-[clamp(16px,2vw,20px)] transition-opacity duration-200 ease-brand motion-reduce:transition-none ${
                s === "lit" ? "border-t-4 border-ink bg-white" : s === "dim" ? "border-t-4 border-rule bg-white opacity-55" : "border-2 border-dashed border-ink bg-paper"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="m-0 font-display text-[20px] leading-[1.15] font-extrabold tracking-[-0.015em]">{p.name}</h3> {tag(s)}
              </div>
              <Rows labels={gap.rowLabels} values={p} template={template} />
            </article>
          );
        })}
      </div>
    </div>
  );
}
