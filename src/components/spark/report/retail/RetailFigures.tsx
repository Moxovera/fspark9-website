"use client";

import { useEffect, useRef, useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useInView } from "@/hooks/useReveal";
import { formatNumber } from "@/lib/poolMath";
import type { RetailFiguresProps } from "@/types/content";

const DURATION = 900;

/**
 * Sayarak gelen sayılar: açılışın dört sayısı (Ink) ve bantlardaki üç
 * sayı (prototip `.figs`, `.nfig`). Ekrana girince (sekmedeyse sekme
 * açıkken) 0'dan değerine bir kez sayar, sonra durur. Şablonun sabit
 * kısmı hep yazılı kalır ("%{n} · %1,81": önce 1,81, sonra 4,25 dolar).
 * `to` olmayanlar (tarih, ok, kesir) hiç saymaz. JS yokken ve
 * reduced-motion'da son değer; ekran okuyucu hep son değeri okur.
 */
export default function RetailFigures({ figures, locale, template, variant, active = true }: RetailFiguresProps) {
  const { ref, seen } = useInView<HTMLDivElement>(0.4);
  const [k, setK] = useState(1);
  const played = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setK(0);
  }, []);

  useEffect(() => {
    if (!seen || !active || played.current) return;
    played.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setK(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, active]);

  const hero = variant === "hero";
  return (
    <div
      ref={ref}
      className={
        hero
          ? "relative grid grid-cols-1 border-t border-inkrule min-[481px]:grid-cols-2 min-[901px]:grid-cols-4"
          : "mt-2 mb-8 grid grid-cols-1 gap-6 min-[701px]:grid-cols-3"
      }
    >
      {figures.map((f, i) => (
        <div
          key={f.label}
          className={
            hero
              ? `min-w-0 border-b border-inkrule pt-[22px] pb-[18px] min-[481px]:mr-[22px] min-[481px]:border-b-0 min-[481px]:pr-[22px] min-[481px]:pb-0 ${i % 2 === 0 ? "min-[481px]:border-r" : ""} ${i < 3 ? "min-[901px]:border-r" : "min-[901px]:mr-0 min-[901px]:border-r-0"}`
              : "min-w-0 border-t border-rule pt-3.5"
          }
        >
          <div
            className={`font-display leading-none font-extrabold tracking-[-0.03em] tabular-nums ${hero ? "text-[clamp(28px,2.8vw,40px)] leading-[1.05] text-balance" : "text-[clamp(28px,3vw,40px)] whitespace-nowrap"}`}
          >
            <span className="sr-only">{f.value}</span>
            <span aria-hidden="true">
              {k === 1 || f.to === undefined || !f.template ? f.value : f.template.replace("{n}", formatNumber(locale, f.to * k, f.decimals ?? 0))}
            </span>
          </div>{" "}
          <p className={`mb-0 text-[14px] leading-[1.5] ${hero ? "mt-2.5 text-dust" : "mt-2 text-stone"}`}>
            <Psd3Text text={f.label} template={template} />
          </p>
        </div>
      ))}
    </div>
  );
}
