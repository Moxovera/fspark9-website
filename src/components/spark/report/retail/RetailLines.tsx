"use client";

import { useEffect, useRef, useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useInView } from "@/hooks/useReveal";
import { formatNumber } from "@/lib/poolMath";
import type { RetailLinesProps } from "@/types/content";

const H = 320;
const PAD = { l: 56, r: 64, t: 20, b: 34 };
const YEARS = [2015, 2017, 2019, 2021, 2023, 2025];

type Key = "banks" | "branches";

/**
 * 02 İki çizgi (prototip `drawLine`): banka sayısı sol eksende (düz
 * çizgi, Ink nokta), şube sayısı sağ eksende (kesik çizgi, beyaz nokta).
 * Değeri olmayan yılda o çizginin noktası yok; çizgi var olanları
 * birleştirir. SVG kutunun gerçek genişliğinde çizilir (ResizeObserver),
 * yazılar dar ekranda küçülmesin. Çizgiler ilk görünüşte soldan sağa bir
 * kez açılır (rt-wipe), noktalar sırayla gelir. Noktaya dokununca ya da
 * klavyeyle seçince o noktanın değeri vurgulanır.
 */
export default function RetailLines({ photo, locale, template }: RetailLinesProps) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(900);
  const [sel, setSel] = useState<string | null>(null);
  const { ref, seen } = useInView<HTMLDivElement>(0.3);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const sm = w < 520;
  const x = (y: number) => PAD.l + ((y - 2015) / 10) * (w - PAD.l - PAD.r);
  const yA = (v: number) => PAD.t + ((2000 - v) / 800) * (H - PAD.t - PAD.b);
  const yB = (v: number) => PAD.t + ((20000 - v) / 4000) * (H - PAD.t - PAD.b);
  const f = (n: number) => formatNumber(locale, n);
  const pts = (k: Key) => photo.points.filter((p) => p[k] !== undefined);
  const path = (k: Key, fy: (v: number) => number) =>
    pts(k)
      .map((p, i) => `${i ? "L" : "M"}${x(p.year).toFixed(1)} ${fy(p[k] as number).toFixed(1)}`)
      .join(" ");
  const years = YEARS.filter((y, i) => !sm || i % 2 === 0 || y === 2025);

  const dot = (k: Key, p: (typeof photo.points)[number], i: number) => {
    const id = `${k}-${p.year}`;
    const on = sel === id;
    const cx = x(p.year);
    const cy = k === "banks" ? yA(p.banks as number) : yB(p.branches as number);
    const text = k === "banks" ? p.banksText : p.branchesText;
    return (
      <g
        key={id}
        role="button"
        tabIndex={0}
        aria-label={`${p.year}, ${photo.series[k]}: ${text}`}
        aria-pressed={on}
        onClick={() => setSel(on ? null : id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSel(on ? null : id);
          }
        }}
        className="kat-dot group cursor-pointer outline-none"
        style={{ ["--i" as string]: i }}
      >
        <circle cx={cx} cy={cy} r={22} className="fill-transparent" />
        <circle cx={cx} cy={cy} r={on ? 7 : 5} strokeWidth={2} className={`stroke-ink ${on ? "fill-flare" : k === "banks" ? "fill-ink" : "fill-white"}`} />
        <circle cx={cx} cy={cy} r={12} fill="none" strokeWidth={2} strokeDasharray="3 3" className="stroke-ink opacity-0 group-focus-visible:opacity-100" />
        <text
          x={k === "banks" ? cx : cx - 10}
          y={k === "banks" ? cy + 24 : cy - 10}
          textAnchor={k === "banks" ? "middle" : "end"}
          className={`fill-ink font-display text-[13px] ${on ? "font-extrabold" : "font-bold"}`}
        >
          {text}
        </text>
      </g>
    );
  };

  return (
    <div>
      <div className="flex flex-wrap gap-6 text-[14px] text-stone">
        <span className="inline-flex items-center gap-2">
          <i aria-hidden="true" className="inline-block w-[22px] border-t-[3px] border-ink" /> {photo.series.banks}
        </span>
        <span className="inline-flex items-center gap-2">
          <i aria-hidden="true" className="inline-block w-[22px] border-t-[3px] border-dashed border-ink" /> {photo.series.branches}
        </span>
      </div>
      <div ref={ref} data-wait={seen ? undefined : ""}>
        <div ref={box} className="relative mt-2 mb-2.5 h-[320px]">
          <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="group" aria-label={`${photo.series.banks}, ${photo.series.branches}`} className="absolute inset-0 block h-full w-full">
            <defs>
              <clipPath id="rt-lines-clip">
                <rect x={0} y={0} width={w} height={H} className="rt-wipe" />
              </clipPath>
            </defs>
            <g aria-hidden="true" className="fill-stone font-mono text-[11px]">
              {years.map((y) => (
                <text key={y} x={x(y)} y={H - 10} textAnchor="middle">
                  {y}
                </text>
              ))}
              {[1200, 1600, 2000].map((v) => (
                <g key={v}>
                  <line x1={PAD.l} x2={w - PAD.r} y1={yA(v)} y2={yA(v)} className="stroke-rule" />
                  <text x={PAD.l - 8} y={yA(v) + 4} textAnchor="end">
                    {f(v)}
                  </text>
                </g>
              ))}
              {[16000, 18000, 20000].map((v) => (
                <text key={v} x={w - PAD.r + 8} y={yB(v) + 4}>
                  {sm ? `${f(v / 1000)}k` : f(v)}
                </text>
              ))}
            </g>
            <g clipPath="url(#rt-lines-clip)" aria-hidden="true">
              <path d={path("banks", yA)} fill="none" strokeWidth={3} className="stroke-ink" />
              <path d={path("branches", yB)} fill="none" strokeWidth={3} strokeDasharray="7 6" className="stroke-ink" />
            </g>
            {pts("banks").map((p, i) => dot("banks", p, i))}
            {pts("branches").map((p, i) => dot("branches", p, i + 1))}
          </svg>
        </div>
      </div>
      <p className="m-0 text-[14px] leading-[1.5] text-stone">
        {photo.chartNote} <Psd3Text text={photo.chartRefs} template={template} />
      </p>
    </div>
  );
}
