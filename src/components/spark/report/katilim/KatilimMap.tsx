"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import KatilimCalcTag from "@/components/spark/report/katilim/KatilimCalcTag";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useInView } from "@/hooks/useReveal";
import { formatNumber, formatPercent } from "@/lib/poolMath";
import type { KatilimBank, KatilimCluster, KatilimMapProps, KatilimOwner } from "@/types/content";

// Çizim alanı (viewBox 640 × 430). Yatay eksen logaritmik 20 ile 2.000
// milyar TL, dikey eksen %3 ile %-3,5 arası kâr/aktif.
const L = 56;
const W = 528;
const T = 24;
const H = 346;
/** Koordinatlar 2 haneye yuvarlanır: sunucu ve tarayıcının log10 sonucu son hanede farklı (hydration). */
const q = (n: number) => Math.round(n * 100) / 100;
const X = (v: number) => q(L + ((Math.log10(v) - Math.log10(20)) / 2) * W);
const Y = (v: number) => q(T + ((3 - v) / 6.5) * H);
/** Daire alanı aktifle orantılı: yarıçap karekökle; en büyük daire (birleşik yapı) 46. */
const R = (assets: number) => q(46 * Math.sqrt(assets / 1807.4));
/** Dokunma alanı: 375 pikselde bile en az ~28 piksel çap. */
const HIT = 30;
const X_TICKS = [20, 50, 100, 200, 500, 1000, 2000];
const Y_TICKS = [3, 2, 1, 0, -1, -2, -3];
const CLUSTERS: KatilimCluster[] = ["trust", "state", "group", "app"];
const OWNERS: KatilimOwner[] = ["state", "foreign", "local", "independent"];
const MERGED = "merged";

type Tone = "fill" | "outline" | "flare" | "stone";
const CLUSTER_TONE: Record<KatilimCluster, Tone> = { trust: "fill", state: "outline", group: "flare", app: "stone" };
const OWNER_TONE: Record<KatilimOwner, Tone> = { state: "fill", foreign: "outline", local: "flare", independent: "stone" };
const TONE_CLASS: Record<Tone, string> = {
  fill: "fill-ink stroke-ink",
  outline: "fill-white stroke-ink",
  flare: "fill-flare stroke-ink",
  stone: "fill-stone stroke-stone",
};
const SQUARE_CLASS: Record<Tone, string> = {
  fill: "bg-ink border-ink",
  outline: "bg-white border-ink",
  flare: "bg-flare border-ink",
  stone: "bg-stone border-stone",
};

/**
 * Etiket yerleri (çizim sabiti, metin değil): dairenin merkezine göre
 * kayma ve hizalama. `lead` olanlarda daireden etikete kısa çizgi.
 * Emlak Katılım ile Türkiye Finans aynı aktifte, dikeyde ayrışıyor.
 */
const LABELS: Record<string, { dx: (r: number) => number; dy: (r: number) => number; anchor: "start" | "middle" | "end"; lead?: boolean }> = {
  kuveyt: { dx: () => 0, dy: (r) => -r - 9, anchor: "middle" },
  emlak: { dx: (r) => -r - 8, dy: () => 4, anchor: "end" },
  tfkb: { dx: (r) => -r - 8, dy: () => 4, anchor: "end" },
  albaraka: { dx: () => -58, dy: () => 42, anchor: "end", lead: true },
  vakif: { dx: () => 46, dy: () => 12, anchor: "start", lead: true },
  ziraat: { dx: () => 0, dy: (r) => r + 17, anchor: "middle" },
  dunya: { dx: (r) => r + 6, dy: () => 4.5, anchor: "start" },
  hayat: { dx: (r) => r + 6, dy: () => 4.5, anchor: "start" },
  tom: { dx: (r) => r + 6, dy: () => 4.5, anchor: "start" },
  [MERGED]: { dx: () => 0, dy: (r) => r + 17, anchor: "middle" },
};

const small = "font-mono text-[11.5px] font-medium tracking-[0.08em] uppercase";
const toggle = (on: boolean) =>
  `inline-flex min-h-11 items-center gap-2.5 border-[1.5px] border-ink px-4 py-2 text-left text-[15px] font-bold transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${on ? "bg-ink text-paper" : "bg-white text-ink"}`;

function Swatch({ tone }: { tone: Tone }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 flex-none">
      <circle cx={12} cy={12} r={8} strokeWidth={2} className={TONE_CLASS[tone]} />
    </svg>
  );
}

/**
 * 01 Harita: kabarcık grafiği. Her daire bir banka (aktif, kâr/aktif).
 * Varsayılan renk kümeye göre; "Sahibine göre boya" sahip tipine göre
 * yeniden boyar ve 14 kareli sayacı açar. "Birleşme sonrası" Ziraat ve
 * Vakıf Katılım'ı birbirine doğru bir kez kaydırıp tek daireye çevirir,
 * ikinci basışta ayırır. Daireye dokunma, tıklama ya da klavye (Tab,
 * Enter, boşluk) kartı açar. Daireler ilk görünüşte küçükten büyüğe bir
 * kez büyür; reduced-motion'da her şey anında. Ekran okuyucuya görünmez
 * bir veri tablosu.
 */
export default function KatilimMap({ map, locale, calcLabel, template }: KatilimMapProps) {
  const [sel, setSel] = useState<string | null>(null);
  const [byOwner, setByOwner] = useState(false);
  const [merged, setMerged] = useState(false);
  const { ref, seen } = useInView<HTMLDivElement>(0.25);

  const m = map.merge;
  const mx = X(m.assets);
  const my = Y(m.ratio);
  const mergeKeys = ["ziraat", "vakif"];
  const rank = [...map.banks].sort((a, b) => a.assets - b.assets).map((b) => b.key);
  // Büyükler önce çizilir, küçükler üstte kalır.
  const drawn = [...map.banks].sort((a, b) => b.assets - a.assets);
  const tone = (b: { cluster: KatilimCluster; owner: KatilimOwner }) => (byOwner ? OWNER_TONE[b.owner] : CLUSTER_TONE[b.cluster]);

  const selected: (KatilimBank & { merged?: boolean }) | null =
    sel === MERGED
      ? { key: MERGED, name: m.name, assets: m.assets, ratio: m.ratio, assetsText: m.assetsText, ratioText: m.ratioText, profitText: "", cluster: "state", owner: "state", line: "", merged: true }
      : (map.banks.find((b) => b.key === sel) ?? null);

  const choose = (key: string) => setSel(key);
  const onKey = (e: KeyboardEvent<SVGGElement>, key: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(key);
    }
  };
  const onMerge = () => {
    const next = !merged;
    setMerged(next);
    if (next && (sel === "ziraat" || sel === "vakif")) setSel(MERGED);
    if (!next && sel === MERGED) setSel(null);
  };

  const label = (key: string, name: string, cx: number, cy: number, r: number, hidden = false) => {
    const p = LABELS[key];
    const lx = q(cx + p.dx(r));
    const ly = q(cy + p.dy(r));
    const angle = Math.atan2(ly - 4 - cy, lx - cx);
    return (
      <g aria-hidden="true" className={`pointer-events-none transition-opacity duration-[240ms] ease-brand max-[559px]:hidden motion-reduce:transition-none ${hidden ? "opacity-0" : ""}`}>
        {p.lead && (
          <line
            x1={q(cx + Math.cos(angle) * (r + 2))}
            y1={q(cy + Math.sin(angle) * (r + 2))}
            x2={lx + (p.anchor === "end" ? 4 : p.anchor === "start" ? -4 : 0)}
            y2={ly - 4}
            strokeWidth={1}
            className="stroke-ink"
          />
        )}
        <text x={lx} y={ly} textAnchor={p.anchor} className="fill-ink font-sans text-[13px] font-bold">
          {name}
        </text>
      </g>
    );
  };

  const rows: [string, ReactNode][] = selected
    ? [
        [map.columns.assets, selected.assetsText],
        [
          map.columns.ratio,
          <>
            {selected.ratioText} <KatilimCalcTag label={calcLabel} />
          </>,
        ],
        ...(selected.merged ? [] : ([[map.columns.profit, selected.profitText]] as [string, ReactNode][])),
        [map.columns.cluster, map.clusters[selected.cluster]],
        [map.columns.owner, map.owner.cardLabels[selected.owner]],
      ]
    : [];

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap gap-2.5" role="group">
        <button type="button" aria-pressed={byOwner} onClick={() => setByOwner((v) => !v)} className={toggle(byOwner)}>
          {map.owner.button}
        </button>
        <button type="button" aria-pressed={merged} onClick={onMerge} className={toggle(merged)}>
          {m.button}
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-[clamp(20px,3vw,40px)] min-[981px]:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <div ref={ref} data-wait={seen ? undefined : ""} className="border-t-2 border-ink bg-white p-2.5">
            <svg viewBox="0 0 640 430" role="group" aria-label={map.axisX} className="block h-auto w-full touch-manipulation">
              <rect x={L} y={T} width={W} height={H} className="fill-paper" />
              <g aria-hidden="true">
                {X_TICKS.map((v) => (
                  <g key={v}>
                    <line x1={X(v)} y1={T} x2={X(v)} y2={T + H} className="stroke-rule" />
                    <text x={X(v)} y={T + H + 18} textAnchor="middle" className="fill-stone font-mono text-[11px]">
                      {formatNumber(locale, v)}
                    </text>
                  </g>
                ))}
                {Y_TICKS.map((v) => (
                  <g key={v}>
                    <line x1={L} y1={Y(v)} x2={L + W} y2={Y(v)} strokeWidth={v === 0 ? 2 : 1} className={v === 0 ? "stroke-ink" : "stroke-rule"} />
                    <text x={L - 8} y={Y(v) + 4} textAnchor="end" className={`font-mono text-[11px] ${v === 0 ? "fill-ink font-medium" : "fill-stone"}`}>
                      {formatPercent(locale, v, 0)}
                    </text>
                  </g>
                ))}
                <text x={L + W} y={T + H + 40} textAnchor="end" className="fill-ink font-mono text-[11.5px] tracking-[0.06em] uppercase">
                  {map.axisX}
                </text>
                <text transform={`translate(14 ${T}) rotate(-90)`} textAnchor="end" className="fill-ink font-mono text-[11.5px] tracking-[0.06em] uppercase">
                  {map.axisY}
                </text>
              </g>

              {/* Birleşik yapı: iki daire yerine oturunca belirir. */}
              <g
                role="button"
                tabIndex={merged ? 0 : -1}
                aria-hidden={!merged}
                aria-label={`${m.name}, ${m.assetsText}, ${m.ratioText}`}
                aria-pressed={sel === MERGED}
                onClick={() => merged && choose(MERGED)}
                onKeyDown={(e) => merged && onKey(e, MERGED)}
                className={`group cursor-pointer outline-none transition-opacity duration-[320ms] ease-brand motion-reduce:transition-none ${merged ? "opacity-100 delay-[560ms] motion-reduce:delay-0" : "pointer-events-none opacity-0"}`}
              >
                <circle cx={mx} cy={my} r={R(m.assets) + 1.5} className="fill-paper" />
                <circle cx={mx} cy={my} r={R(m.assets)} strokeWidth={2.5} className={`transition-[fill,stroke] duration-[480ms] ease-brand motion-reduce:transition-none ${TONE_CLASS[byOwner ? OWNER_TONE.state : CLUSTER_TONE.state]}`} />
                <circle cx={mx} cy={my} r={R(m.assets) + 6} fill="none" strokeWidth={2} strokeDasharray="4 3" className={`stroke-ink ${sel === MERGED ? "" : "opacity-0 group-focus-visible:opacity-100"}`} />
              </g>

              {drawn.map((b) => {
                const cx = X(b.assets);
                const cy = Y(b.ratio);
                const r = R(b.assets);
                const moving = mergeKeys.includes(b.key);
                const gone = moving && merged;
                const isSel = sel === b.key;
                return (
                  <g
                    key={b.key}
                    role="button"
                    tabIndex={gone ? -1 : 0}
                    aria-hidden={gone}
                    aria-label={`${b.name}, ${b.assetsText}, ${b.ratioText}`}
                    aria-pressed={isSel}
                    onClick={() => !gone && choose(b.key)}
                    onKeyDown={(e) => !gone && onKey(e, b.key)}
                    className={`group cursor-pointer outline-none ${moving ? "transition-[transform,opacity] duration-[640ms] ease-brand motion-reduce:transition-none" : ""} ${gone ? "pointer-events-none" : ""}`}
                    style={moving ? { transform: gone ? `translate(${q(mx - cx)}px, ${q(my - cy)}px)` : "translate(0px, 0px)", opacity: gone ? 0 : 1 } : undefined}
                  >
                    <circle cx={cx} cy={cy} r={Math.max(r, HIT)} className="fill-transparent" />
                    <g className="kat-grow" style={{ ["--i" as string]: rank.indexOf(b.key) }}>
                      <circle cx={cx} cy={cy} r={r + 1.5} className="fill-paper" />
                      <circle cx={cx} cy={cy} r={r} strokeWidth={2.5} className={`transition-[fill,stroke] duration-[480ms] ease-brand motion-reduce:transition-none ${TONE_CLASS[tone(b)]}`} />
                    </g>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r + 6}
                      fill="none"
                      strokeWidth={2}
                      strokeDasharray="4 3"
                      className={`stroke-ink ${isSel ? "" : "opacity-0 group-focus-visible:opacity-100"}`}
                    />
                  </g>
                );
              })}

              {drawn.map((b) => (
                <g key={`l-${b.key}`}>{label(b.key, b.name, X(b.assets), Y(b.ratio), R(b.assets), mergeKeys.includes(b.key) && merged)}</g>
              ))}
              {label(MERGED, m.name, mx, my, R(m.assets), !merged)}
            </svg>
          </div>

          {/* Dar ekranda etiketler gizli: isimler düğme olarak altta (44px dokunma). */}
          <div className="mt-3 flex flex-wrap gap-1.5 min-[560px]:hidden">
            {[...(merged ? [{ key: MERGED, name: m.name }] : []), ...map.banks.filter((b) => !(merged && mergeKeys.includes(b.key)))].map((b) => (
              <button
                key={b.key}
                type="button"
                aria-pressed={sel === b.key}
                onClick={() => choose(b.key)}
                className={`min-h-11 border-[1.5px] border-ink px-2.5 py-1.5 text-left text-[13.5px] ${sel === b.key ? "bg-ink text-paper" : "bg-white"}`}
              >
                {b.name}
              </button>
            ))}
          </div>

          <ul className="mt-3.5 mb-0 flex list-none flex-wrap gap-x-4 gap-y-1.5 p-0 text-[13.5px]">
            {byOwner
              ? OWNERS.map((o) => (
                  <li key={o} className="flex items-center gap-2">
                    <Swatch tone={OWNER_TONE[o]} /> {map.owner.groups.find((g) => g.key === o)?.label}
                  </li>
                ))
              : CLUSTERS.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <Swatch tone={CLUSTER_TONE[c]} /> {map.clusters[c]}
                  </li>
                ))}
          </ul>

          {merged && (
            <p className="kat-merge-line mt-4 mb-0 max-w-[70ch] border-l-2 border-ink pl-3.5 text-[15.5px]">
              <Psd3Text text={m.text} template={template} /> <KatilimCalcTag label={calcLabel} />
            </p>
          )}

          <div className="sr-only">
          <table>
            <thead>
              <tr>
                {Object.values(map.columns).map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {map.banks.map((b) => (
                <tr key={b.key}>
                  <th scope="row">{b.name}</th>
                  <td>{b.assetsText}</td>
                  <td>{b.ratioText}</td>
                  <td>{b.profitText}</td>
                  <td>{map.clusters[b.cluster]}</td>
                  <td>{map.owner.cardLabels[b.owner]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>

        <div className="grid min-w-0 gap-5">
          <div aria-live="polite" className="grid min-w-0 gap-3.5 border-t-2 border-ink bg-white p-[clamp(18px,3vw,26px)]">
            {selected ? (
              <>
                <span className="flex items-center gap-2 font-mono text-[11.5px] tracking-[0.08em] text-stone uppercase">
                  <Swatch tone={tone(selected)} /> {byOwner ? map.owner.cardLabels[selected.owner] : map.clusters[selected.cluster]}
                </span>
                <h3 className="m-0 font-display text-[clamp(24px,2.8vw,32px)] leading-[1.1] font-extrabold tracking-[-0.025em]">{selected.name}</h3>
                <dl className="m-0 grid">
                  {rows.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 border-t border-rule py-2">
                      <dt className="text-[14px] text-stone">{k}</dt>{" "}
                      <dd className="m-0 text-right font-display text-[16px] font-bold tabular-nums">{v}</dd>
                    </div>
                  ))}
                </dl>
                {selected.line && (
                  <p className="m-0 text-[15.5px]">
                    <Psd3Text text={selected.line} template={template} />
                  </p>
                )}
                {selected.note && (
                  <p className="m-0 border-t border-rule pt-3 text-[13.5px] text-stone">
                    <Psd3Text text={selected.note} template={template} />
                  </p>
                )}
              </>
            ) : (
              <p className="m-0 text-[15.5px]">{map.intro}</p>
            )}
          </div>

          {byOwner && (
            <div className="grid gap-4 border-t-2 border-ink bg-white p-[clamp(18px,3vw,26px)]">
              {map.owner.groups.map((g) => (
                <div key={g.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2">
                  <span className={`${small} flex items-center gap-2`}>
                    <Swatch tone={OWNER_TONE[g.key]} /> {g.label}
                  </span>{" "}
                  <span className="font-display text-[22px] leading-none font-extrabold tabular-nums">{g.banks.length}</span>
                  <ul className="col-span-2 m-0 flex list-none flex-wrap gap-1.5 p-0">
                    {g.banks.map((name, i) => (
                      <li key={name} className="group relative">
                        <span
                          tabIndex={0}
                          aria-label={name}
                          className={`kat-in block size-[26px] border-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${SQUARE_CLASS[OWNER_TONE[g.key]]}`}
                          style={{ animationDelay: `${i * 60}ms` }}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-full left-0 z-10 mb-1.5 hidden bg-ink px-2 py-1 text-[12.5px] whitespace-nowrap text-paper group-focus-within:block group-hover:block"
                        >
                          {name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="m-0 border-t border-rule pt-3 text-[14px] text-stone">
                <Psd3Text text={map.owner.note} template={template} />
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-2">
        {map.strips.map((s) => (
          <p key={s} className="m-0 border-t border-rule pt-3 text-[14.5px] text-stone">
            <Psd3Text text={s} template={template} />
          </p>
        ))}
      </div>
    </div>
  );
}
