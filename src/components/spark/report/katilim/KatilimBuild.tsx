"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { KatilimBuildProps } from "@/types/content";

const small = "font-mono text-[11.5px] font-medium tracking-[0.08em] uppercase";

/**
 * 05 Bankanı kur: altı seçim kartı radyo grubu gibi (ok tuşları gezer,
 * boşluk ya da Enter seçer). Seçilen kart Ink, diğerleri soluk. Sonuç
 * panelinde dört çubuk, her biri dört kare: dolu kareler Flare, boşlar Ink
 * çerçeve; seçim değişince kareler soldan sağa bir kez dolar (kat-fill).
 */
export default function KatilimBuild({ build, questionLabel, template }: KatilimBuildProps) {
  const [sel, setSel] = useState<number | null>(null);
  const [focus, setFocus] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const n = build.options.length;
  const option = sel === null ? null : build.options[sel];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>, i: number) => {
    const moves: Record<string, number> = {
      ArrowRight: (i + 1) % n,
      ArrowDown: (i + 1) % n,
      ArrowLeft: (i - 1 + n) % n,
      ArrowUp: (i - 1 + n) % n,
      Home: 0,
      End: n - 1,
    };
    if (e.key in moves) {
      e.preventDefault();
      setFocus(moves[e.key]);
      refs.current[moves[e.key]]?.focus();
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      setSel(i);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 items-start gap-[clamp(20px,3vw,36px)] min-[1101px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div role="radiogroup" aria-label={build.head.title} className="grid grid-cols-1 gap-3 min-[641px]:grid-cols-2 min-[1101px]:grid-cols-3">
          {build.options.map((o, i) => {
            const on = sel === i;
            return (
              <div
                key={o.title}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="radio"
                aria-checked={on}
                tabIndex={(sel ?? focus) === i ? 0 : -1}
                onClick={() => {
                  setSel(i);
                  setFocus(i);
                }}
                onKeyDown={(e) => onKeyDown(e, i)}
                onFocus={() => setFocus(i)}
                className={`grid min-h-[96px] cursor-pointer content-between gap-3 border-[1.5px] border-ink p-[18px] transition-[background-color,color,opacity] duration-[320ms] ease-brand outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none ${on ? "bg-ink text-paper" : "bg-white"} ${sel !== null && !on ? "opacity-45" : ""}`}
              >
                <span className={`font-mono text-[11px] tracking-[0.08em] ${on ? "text-dust" : "text-stone"}`}>{String(i + 1).padStart(2, "0")}</span>{" "}
                <span className="font-display text-[clamp(19px,2vw,23px)] leading-[1.15] font-extrabold tracking-[-0.015em]">{o.title}</span>
              </div>
            );
          })}
        </div>

        <div aria-live="polite" className="grid min-w-0 gap-4 border-t-2 border-ink bg-white p-[clamp(18px,3vw,26px)]">
          <p className="m-0 text-[13.5px] text-stone">{build.barsNote}</p>
          {option ? (
            <>
              <h3 className="m-0 font-display text-[clamp(22px,2.6vw,28px)] leading-[1.1] font-extrabold tracking-[-0.02em]">{option.title}</h3>
              <div className="grid gap-2.5">
                {build.bars.map((label, b) => (
                  <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                    <span className="text-[14px]">{label}</span>{" "}
                    <span className="flex gap-1" aria-label={`${option.bars[b]} / 4`} role="img">
                      {[0, 1, 2, 3].map((j) => (
                        <span
                          key={`${sel}-${b}-${j}`}
                          className={`block size-[18px] border-[1.5px] border-ink ${j < option.bars[b] ? "kat-fill bg-flare" : ""}`}
                          style={{ ["--i" as string]: j }}
                        />
                      ))}
                    </span>
                  </div>
                ))}
              </div>
              {(
                [
                  [build.exampleLabel, option.example],
                  [build.stuckLabel, option.stuck],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="grid gap-1 border-t border-rule pt-3">
                  <span className={`${small} text-stone`}>{k}</span>{" "}
                  <p className="m-0 text-[15.5px]">
                    <Psd3Text text={v} template={template} />
                  </p>
                </div>
              ))}
              <div className="grid gap-1.5 border-2 border-flare p-4">
                <span className={small}>{questionLabel}</span>{" "}
                <p className="m-0 font-display text-[18px] leading-[1.3] font-bold tracking-[-0.01em]">{option.question}</p>
              </div>
            </>
          ) : (
            <p className="m-0 font-display text-[20px] font-bold">{build.empty}</p>
          )}
        </div>
      </div>
      <p className="mt-6 mb-0 max-w-[60ch] font-display text-[clamp(19px,2.2vw,24px)] leading-[1.3] font-bold tracking-[-0.015em]">{build.always}</p>
    </>
  );
}
