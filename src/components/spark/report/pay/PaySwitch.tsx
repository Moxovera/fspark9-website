"use client";

import { useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { PaySwitchProps } from "@/types/content";

/**
 * 02 Güvenen kim (prototip `.sw`, `.jr`): iki konumlu anahtar, varsayılan
 * Mağaza kendisi. Altında dört adım; 761px ve üstünde yatay, altında dikey
 * çizgi. İki modelin metni aynı ızgara hücresinde durur, görünmeyeni gizli:
 * yükseklik hep uzun olana göre, anahtar değişince sayfa zıplamaz.
 */
export default function PaySwitch({ labels, steps, groupLabel, template }: PaySwitchProps) {
  const [side, setSide] = useState(0);

  return (
    <>
      <div role="group" aria-label={groupLabel} className="mb-[22px] inline-flex max-w-full border-[1.5px] border-ink">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={side === i}
            onClick={() => setSide(i)}
            className={`min-h-11 min-w-0 px-3 py-2.5 font-mono text-[12px] font-medium tracking-[0.04em] uppercase transition-colors duration-[240ms] ease-brand motion-reduce:transition-none min-[420px]:px-[18px] min-[420px]:tracking-[0.08em] ${side === i ? "bg-ink text-paper" : "bg-transparent"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <ol
        aria-live="polite"
        className="m-0 mb-3 ml-[7px] grid list-none grid-cols-1 border-l-2 border-ink p-0 min-[761px]:mt-2 min-[761px]:ml-0 min-[761px]:grid-cols-4 min-[761px]:border-t-2 min-[761px]:border-l-0"
      >
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`relative min-w-0 pb-[22px] pl-6 before:absolute before:top-1 before:-left-2 before:size-3.5 before:content-[''] min-[761px]:pt-5 min-[761px]:pr-5 min-[761px]:pb-2 min-[761px]:pl-0 min-[761px]:before:-top-2 min-[761px]:before:left-0 ${i === steps.length - 1 ? "before:bg-flare before:outline-2 before:outline-ink" : "before:bg-ink"}`}
          >
            <h3 className="m-0 mb-2.5 font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em]">{step.title}</h3>
            <div className="grid">
              {step.texts.map((text, j) => (
                <p key={j} aria-hidden={side !== j} className={`m-0 text-[15px] [grid-area:1/1] ${side === j ? "" : "invisible"}`}>
                  <Psd3Text text={text} template={template} />
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
