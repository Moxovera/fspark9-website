"use client";

import { useState } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useInView } from "@/hooks/useReveal";
import type { KatilimGrowthProps } from "@/types/content";

// viewBox 640 × 300. Yatay eksen zaman (2024 sonundan ay olarak), dikey 0 ile 5 trilyon TL.
const L = 24;
const W = 560;
const T = 34;
const H = 220;
const MONTHS = [0, 12, 15, 18];
const X = (i: number) => L + (MONTHS[i] / 18) * W;
const Y = (v: number) => T + H - (v / 5) * H;

type Series = "assets" | "collected" | "lent";

/**
 * 02 Büyüme grafiği: kalın aktif çizgisi, altında ince toplanan ve
 * kullandırılan fon çizgileri (Haziran'da değer yok, ince çizgiler
 * Mart'ta biter). Çizgiler ilk görünüşte soldan sağa bir kez çizilir.
 * Noktaya ya da alttaki dönem düğmesine dokununca o dönemin değerleri ve
 * faal banka sayısı görünür.
 */
export default function KatilimGrowth({ photo, template }: KatilimGrowthProps) {
  const { points, series } = photo;
  const [sel, setSel] = useState(points.length - 1);
  const { ref, seen } = useInView<HTMLDivElement>(0.3);
  const p = points[sel];

  const path = (key: Series) =>
    points
      .map((pt, i) => (pt[key] === undefined ? null : `${X(i).toFixed(1)} ${Y(pt[key] as number).toFixed(1)}`))
      .filter(Boolean)
      .map((xy, i) => `${i === 0 ? "M" : "L"}${xy}`)
      .join(" ");

  const rows: [string, string | undefined][] = [
    [series.assets, p.assetsText],
    [series.collected, p.collectedText],
    [series.lent, p.lentText],
    [series.banks, p.banksText],
  ];

  return (
    <div className="grid grid-cols-1 items-start gap-[clamp(20px,3vw,40px)] min-[901px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <div ref={ref} data-wait={seen ? undefined : ""} className="border-t-2 border-ink bg-white p-2.5">
          <svg viewBox="0 0 640 300" role="group" aria-label={series.assets} className="block h-auto w-full">
            <g aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((v) => (
                <line key={v} x1={L} y1={Y(v)} x2={L + W} y2={Y(v)} strokeWidth={v === 0 ? 2 : 1} className={v === 0 ? "stroke-ink" : "stroke-rule"} />
              ))}
              {points.map((pt, i) => (
                <text key={pt.period} x={X(i)} y={T + H + 22} textAnchor={i === 0 ? "start" : i >= 2 ? "end" : "middle"} className="fill-stone font-mono text-[11px] max-[559px]:hidden">
                  {pt.period}
                </text>
              ))}
            </g>
            <path d={path("collected")} pathLength={1} fill="none" strokeWidth={1.75} className="kat-draw stroke-ink" aria-hidden="true" />
            <path d={path("lent")} pathLength={1} fill="none" strokeWidth={1.75} className="kat-draw stroke-stone" aria-hidden="true" />
            <path d={path("assets")} pathLength={1} fill="none" strokeWidth={4} strokeLinejoin="round" className="kat-draw stroke-ink" aria-hidden="true" />
            {points.map((pt, i) => (
              <g key={pt.period} aria-hidden="true" className="kat-dot" style={{ ["--i" as string]: i }}>
                {pt.collected !== undefined && <circle cx={X(i)} cy={Y(pt.collected)} r={4} className="fill-white stroke-ink" strokeWidth={1.75} />}
                {pt.lent !== undefined && <circle cx={X(i)} cy={Y(pt.lent)} r={4} className="fill-white stroke-stone" strokeWidth={1.75} />}
                {(i === 0 || i === points.length - 1) && <text x={X(i)} y={Y(pt.assets) - 16} textAnchor={i === 0 ? "start" : i === points.length - 1 ? "end" : "middle"} className="fill-ink font-sans text-[13px] font-bold max-[559px]:hidden">
                  {pt.assetsText}
                </text>}
              </g>
            ))}
            {points.map((pt, i) => (
              <g
                key={`hit-${pt.period}`}
                role="button"
                tabIndex={0}
                aria-label={pt.period}
                aria-pressed={i === sel}
                onClick={() => setSel(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSel(i);
                  }
                }}
                className="group cursor-pointer outline-none"
              >
                <circle cx={X(i)} cy={Y(pt.assets)} r={26} className="fill-transparent" />
                <circle cx={X(i)} cy={Y(pt.assets)} r={i === sel ? 9 : 7} strokeWidth={2.5} className={`kat-dot stroke-ink ${i === sel ? "fill-flare" : "fill-ink"}`} style={{ ["--i" as string]: i }} />
                <circle cx={X(i)} cy={Y(pt.assets)} r={15} fill="none" strokeWidth={2} strokeDasharray="4 3" className="stroke-ink opacity-0 group-focus-visible:opacity-100" />
              </g>
            ))}
          </svg>
        </div>
        <ul className="mt-3 mb-0 flex list-none flex-wrap gap-x-5 gap-y-1.5 p-0 text-[13.5px]">
          {(
            [
              ["assets", "h-1 bg-ink"],
              ["collected", "h-0.5 bg-ink"],
              ["lent", "h-0.5 bg-stone"],
            ] as const
          ).map(([k, cls]) => (
            <li key={k} className="flex items-center gap-2">
              <span aria-hidden="true" className={`inline-block w-6 ${cls}`} /> {series[k]}
            </li>
          ))}
        </ul>
        <p className="mt-3 mb-0 max-w-[70ch] text-[13.5px] text-stone">{photo.chartNote}</p>
      </div>

      <div className="grid min-w-0 gap-3">
        <div className="grid grid-cols-2 min-[561px]:grid-cols-4 min-[901px]:grid-cols-2">
          {points.map((pt, i) => (
            <button
              key={pt.period}
              type="button"
              aria-pressed={i === sel}
              onClick={() => setSel(i)}
              className={`-mr-[1.5px] -mb-[1.5px] min-h-11 border-[1.5px] border-ink px-3 py-2 text-left font-mono text-[12px] tracking-[0.06em] uppercase ${i === sel ? "bg-ink text-paper" : "bg-white"}`}
            >
              {pt.period}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="grid gap-0 border-t-2 border-ink bg-white px-[clamp(16px,2.4vw,22px)] py-3">
          <p className="m-0 mb-1 font-display text-[20px] font-extrabold tracking-[-0.015em]">
            {p.period} <Psd3Text text={p.refs} template={template} />
          </p>
          <dl className="m-0 grid">
            {rows
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 border-t border-rule py-2">
                  <dt className="text-[14px] text-stone">{k}</dt>{" "}
                  <dd className="m-0 text-right font-display text-[16px] font-bold tabular-nums">{v}</dd>
                </div>
              ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
