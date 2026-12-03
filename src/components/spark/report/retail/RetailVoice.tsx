"use client";

import { useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { RetailVoiceProps } from "@/types/content";

type Side = "traditional" | "digital";
const SIDES: Side[] = ["traditional", "digital"];

/**
 * 08 Şikayet anahtarı (prototip `.sw`): iki konumlu anahtar, varsayılan
 * Geleneksel. Altında dört satır: solda şikayet kalın, sağda veri ve
 * kaynak; dar ekranda alt alta. Anahtar değişince liste bir kez yer
 * değiştirir (rt-fade, liste tarafa göre yeniden kurulur).
 */
export default function RetailVoice({ voice, template }: RetailVoiceProps) {
  const [side, setSide] = useState<Side>("traditional");

  return (
    <>
      <div role="group" className="mb-[22px] inline-flex border-[1.5px] border-ink">
        {SIDES.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={side === s}
            onClick={() => setSide(s)}
            className={`min-h-11 px-[18px] py-2.5 font-mono text-[12px] font-medium tracking-[0.08em] uppercase transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${side === s ? "bg-ink text-paper" : "bg-transparent"}`}
          >
            {voice.switch[s]}
          </button>
        ))}
      </div>
      <ul key={side} aria-live="polite" className="rt-fade m-0 max-w-[900px] list-none p-0">
        {voice.lists[side].map((c) => (
          <li key={c.title} className="grid grid-cols-1 gap-1 border-t border-rule py-3.5 min-[701px]:grid-cols-[260px_minmax(0,1fr)] min-[701px]:gap-5">
            <b className="text-[17px]">{c.title}</b>{" "}
            <span>
              {c.data} <Psd3Text text={c.refs} template={template} />
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
