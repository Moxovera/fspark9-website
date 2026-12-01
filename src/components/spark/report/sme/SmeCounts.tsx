"use client";

import { useEffect, useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useInView } from "@/hooks/useReveal";
import { formatNumber } from "@/lib/poolMath";
import type { SmeCountsProps } from "@/types/content";

const DURATION = 1100;

/**
 * 06 Boşluk durağının üç talep sayısı (Paper zemin). Açılıştaki ikizler
 * (SmeTwins) gibi ekrana girince 0'dan bir kez sayar, sonra durur. JS
 * yokken ve reduced-motion'da son değer; ekran okuyucu hep son değeri okur.
 */
export default function SmeCounts({ figures, locale, template }: SmeCountsProps) {
  const { ref, seen } = useInView<HTMLDivElement>(0.4);
  const [k, setK] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setK(0);
  }, []);

  useEffect(() => {
    if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setK(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen]);

  return (
    <div ref={ref} className="grid grid-cols-1 gap-x-8 min-[721px]:grid-cols-3">
      {figures.map((f) => (
        <div key={f.label} className="grid min-w-0 content-start gap-3 border-t-2 border-ink pt-5 pb-6">
          <div className="font-display text-[clamp(48px,6.4vw,84px)] leading-[0.9] font-extrabold tracking-[-0.045em] tabular-nums">
            <span className="sr-only">{f.value}</span>
            <span aria-hidden="true">{k === 1 ? f.value : f.template.replace("{n}", formatNumber(locale, f.to * k, f.decimals))}</span>
          </div>
          <p className="m-0 max-w-[36ch] text-[15.5px] leading-[1.45]">
            <Psd3Text text={f.label} template={template} />
          </p>
        </div>
      ))}
    </div>
  );
}
