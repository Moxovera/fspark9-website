"use client";

import { useEffect, useState } from "react";
import KatilimCalcTag from "@/components/spark/report/katilim/KatilimCalcTag";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useInView } from "@/hooks/useReveal";
import { formatNumber } from "@/lib/poolMath";
import type { KatilimFiguresProps } from "@/types/content";

const DURATION = 1100;

/**
 * Sayarak gelen sayılar: açılışın dört sayısı (Ink) ve 06'nın üç sayısı.
 * Ekrana girince 0'dan değerine bir kez sayar (cubic-out), sonra durur.
 * Şablon sabit kısmı hep yazılı tutar ("{n} / 14": önce 14, sonra 5 dolar).
 * JS yokken ve reduced-motion'da son değer; ekran okuyucu hep son değeri okur.
 */
export default function KatilimFigures({ figures, locale, template, calcLabel, variant }: KatilimFiguresProps) {
  const { ref, seen } = useInView<HTMLDivElement>(0.3);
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

  const hero = variant === "hero";
  return (
    <div
      ref={ref}
      className={hero ? "grid grid-cols-2 border-t border-inkrule min-[1101px]:grid-cols-4" : "grid grid-cols-1 gap-x-8 min-[721px]:grid-cols-3"}
    >
      {figures.map((f, i) => (
        <div
          key={f.label}
          className={
            hero
              ? `min-w-0 border-inkrule pt-[22px] pr-[18px] pb-1 ${i % 2 === 0 ? "border-r" : "pl-[18px]"} ${i >= 2 ? "border-t" : ""} ${i === 2 ? "pl-0" : ""} min-[1101px]:border-t-0 ${i > 0 ? "min-[1101px]:pl-[22px]" : ""} ${i < 3 ? "min-[1101px]:border-r" : "min-[1101px]:border-r-0"}`
              : "grid min-w-0 content-start gap-3 border-t-2 border-ink pt-5 pb-6"
          }
        >
          <div
            className={`font-display leading-none font-extrabold tracking-[-0.03em] tabular-nums ${hero ? "text-[clamp(30px,4vw,50px)]" : "text-[clamp(44px,6vw,76px)] leading-[0.9] tracking-[-0.045em]"}`}
          >
            <span className="sr-only">{f.value}</span>
            <span aria-hidden="true">{k === 1 ? f.value : f.template.replace("{n}", formatNumber(locale, f.to * k, f.decimals))}</span>
          </div>
          <p className={`mb-0 text-[14.5px] leading-[1.45] ${hero ? "mt-2.5 text-dust" : "m-0 max-w-[36ch] text-[15.5px]"}`}>
            <Psd3Text text={f.label} template={template} />
            {"calc" in f && f.calc && calcLabel && (
              <>
                {" "}
                <KatilimCalcTag label={calcLabel} />
              </>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}
