"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { useInView } from "@/hooks/useReveal";
import { fill } from "@/lib/format";
import type { SmeDepositsProps, SmeTokenTone } from "@/types/content";

const TONE: Record<SmeTokenTone, string> = {
  ink: "bg-ink",
  stone: "bg-stone",
  flare: "bg-flare",
};

/**
 * 05 Mevduat nerede duruyor: 100 jetonluk 10x10 ızgara. Ülke anahtarı,
 * altında bankalar sekme (ok tuşlarıyla), bazı bankalarda alt anahtar
 * (N26 parçalara ayrılır ve lejant çıkar, Starling 2'ye iner). Krediye
 * dönen jeton Flare, gerisi Ink çizgi. Ekrana girince ve her seçim
 * değişince jetonlar soldan sağa, satır satır bir kez dolar (`sme-token`,
 * ızgara yeniden kurulur); reduced-motion'da anında. Ekran okuyucu
 * ızgarayı tek cümle olarak okur.
 */
export default function SmeDeposits({ deposits, template }: SmeDepositsProps) {
  const [country, setCountry] = useState(0);
  const [bankIndex, setBankIndex] = useState(0);
  const [split, setSplit] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { ref, seen } = useInView<HTMLDivElement>(0.3);

  const banks = deposits.countries[country].banks;
  const bank = banks[bankIndex];
  const open = split && bank.split ? bank.split : null;
  const tones: (SmeTokenTone | null)[] = open
    ? open.parts
      ? open.parts.flatMap((p) => Array<SmeTokenTone>(p.tokens).fill(p.tone))
      : Array<SmeTokenTone>(open.tokens).fill("flare")
    : Array<SmeTokenTone>(bank.tokens).fill("flare");
  const cells = Array.from({ length: 100 }, (_, i) => tones[i] ?? null);
  const lent = open ? open.tokens : bank.tokens;

  const pickCountry = (i: number) => {
    setCountry(i);
    setBankIndex(0);
    setSplit(false);
  };
  const pickBank = (i: number) => {
    setBankIndex(i);
    setSplit(false);
  };
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, at: number) => {
    const last = banks.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? at === last
          ? 0
          : at + 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? at === 0
            ? last
            : at - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    pickBank(next);
    tabs.current[next]?.focus();
  };

  const panelId = "sme-dep-panel";
  const tabId = (i: number) => `sme-dep-tab-${i}`;

  return (
    <div className="grid gap-[clamp(20px,3vw,32px)]">
      <div className="grid gap-3">
        <div role="group" aria-label={deposits.countryLabel} className="flex">
          {deposits.countries.map((c, i) => (
            <button
              key={c.key}
              type="button"
              aria-pressed={i === country}
              onClick={() => pickCountry(i)}
              className={`min-h-11 border-2 border-ink px-4 py-2 text-[15px] font-bold ${i > 0 ? "-ml-[2px]" : ""} ${i === country ? "bg-ink text-paper" : "bg-white"}`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div role="tablist" aria-label={deposits.banksLabel} className="flex flex-wrap gap-1.5">
          {banks.map((b, i) => (
            <button
              key={b.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={i === bankIndex}
              aria-controls={panelId}
              tabIndex={i === bankIndex ? 0 : -1}
              onClick={() => pickBank(i)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`min-h-11 border-[1.5px] border-ink px-3 py-1.5 text-left text-[14px] ${i === bankIndex ? "bg-flare font-bold" : "bg-white"}`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(bankIndex)}
        className="grid grid-cols-1 items-start gap-[clamp(20px,3.5vw,48px)] min-[861px]:grid-cols-[minmax(0,420px)_minmax(0,1fr)]"
      >
        <div ref={ref} className="grid min-w-0 gap-4">
          <div
            key={`${seen}-${country}-${bankIndex}-${open ? 1 : 0}`}
            role="img"
            aria-label={open ? open.aria : bank.aria}
            data-wait={seen ? undefined : ""}
            className="sme-tokens grid max-w-[420px] grid-cols-10 gap-[3px]"
          >
            {cells.map((tone, i) => (
              <span key={i} className="relative aspect-square border-[1.5px] border-ink bg-white">
                {tone && <span className={`sme-token absolute inset-0 ${TONE[tone]}`} style={{ "--i": i } as CSSProperties} />}
              </span>
            ))}
          </div>
          <p aria-hidden="true" className="m-0 font-display text-[clamp(44px,6vw,72px)] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
            {fill(deposits.outOfTemplate, { n: String(lent) })}
          </p>
        </div>

        <div className="grid min-w-0 gap-4 border-t-2 border-ink bg-white p-[clamp(18px,2.5vw,26px)]">
          <h3 className="m-0 font-display text-[clamp(22px,2.6vw,28px)] leading-[1.15] font-extrabold tracking-[-0.02em]">{bank.name}</h3>
          <p aria-live="polite" className="m-0 text-[15.5px]">
            <Psd3Text text={bank.card} template={template} />
          </p>
          {bank.split && (
            <button
              type="button"
              role="switch"
              aria-checked={split}
              onClick={() => setSplit((v) => !v)}
              className="flex min-h-11 items-center gap-3 justify-self-start text-left text-[15px] font-bold"
            >
              <span aria-hidden="true" className={`relative h-6 w-11 flex-none border-2 border-ink ${split ? "bg-ink" : "bg-white"}`}>
                <span
                  className={`absolute top-[2px] size-4 transition-[left] duration-200 ease-brand motion-reduce:transition-none ${split ? "left-[21px] bg-flare" : "left-[2px] bg-ink"}`}
                />
              </span>
              {bank.split.label}
            </button>
          )}
          {open?.parts && (
            <ul className="m-0 grid list-none gap-2 p-0 text-[14.5px]">
              {open.parts.map((p) => (
                <li key={p.label} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className={`size-3.5 flex-none border-[1.5px] border-ink ${TONE[p.tone]}`} />
                  <span>{p.label}</span> <b className="font-mono text-[13px] font-medium tabular-nums">{p.value}</b>
                </li>
              ))}
            </ul>
          )}
          {bank.note && <p className="m-0 text-[13px] text-stone">{bank.note}</p>}
        </div>
      </div>
    </div>
  );
}
