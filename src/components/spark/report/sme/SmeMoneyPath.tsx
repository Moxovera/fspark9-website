"use client";

import { useState, type CSSProperties } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { SmeMoneyPathProps } from "@/types/content";

/**
 * 06 İngiltere bloğu, paranın yolu: tek düğme. Basınca dört kutu soldan
 * sağa (dar ekranda yukarıdan aşağı) sırayla yanar, aralarındaki çizgi bir
 * kez çizilir, bitince sonuç cümlesi gelir (`sme-path-*`, CSS gecikmesiyle;
 * zamanlayıcı yok). Tekrar basınca blok yeniden kurulur ve baştan oynar.
 * Reduced-motion'da kutular, çizgi ve cümle anında.
 */
export default function SmeMoneyPath({ uk, template }: SmeMoneyPathProps) {
  const [run, setRun] = useState(0);
  const on = run > 0;

  return (
    <div className="grid gap-5">
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="inline-flex min-h-11 items-center justify-self-start bg-ink px-4 py-2.5 text-left text-[15px] font-bold text-paper"
      >
        {uk.button}
      </button>
      <div key={run} className="grid gap-5">
        <ol className="relative m-0 grid list-none grid-cols-1 gap-5 p-0 min-[861px]:grid-cols-4 min-[861px]:gap-8">
          <span
            aria-hidden="true"
            className={`absolute top-6 bottom-6 left-[19px] w-[2px] bg-rule min-[861px]:top-1/2 min-[861px]:right-[12.5%] min-[861px]:bottom-auto min-[861px]:left-[12.5%] min-[861px]:h-[2px] min-[861px]:w-auto`}
          >
            {on && <span className="sme-path-line absolute inset-0 bg-ink" />}
          </span>
          {uk.steps.map((s, i) => (
            <li
              key={s.title}
              style={{ "--i": i } as CSSProperties}
              className={`relative grid min-w-0 content-start gap-1 border-2 border-ink px-4 py-3.5 ${on ? "sme-path-step on-ink bg-ink text-paper" : "bg-white"}`}
            >
              <span className="font-mono text-[11px] tracking-[0.08em] uppercase opacity-70">{String(i + 1).padStart(2, "0")}</span>{" "}
              <b className="font-display text-[19px] leading-[1.2] font-extrabold tracking-[-0.015em]">{s.title}</b>{" "}
              <span className="text-[14px] leading-[1.4]">
                <Psd3Text text={s.sub} template={template} />
              </span>
            </li>
          ))}
        </ol>
        {on && (
          <p aria-live="polite" className="sme-path-result m-0 max-w-[52ch] font-display text-[clamp(20px,2.3vw,26px)] leading-[1.25] font-bold tracking-[-0.02em]">
            {uk.result}
          </p>
        )}
      </div>
    </div>
  );
}
