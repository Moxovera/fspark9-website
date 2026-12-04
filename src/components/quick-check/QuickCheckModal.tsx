"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "@/i18n/navigation";
import { CloseIcon } from "@/components/icons";
import { useBooking } from "@/hooks/useBooking";
import { useDialogFocus } from "@/hooks/useDialogFocus";
import { useQuickCheck } from "@/components/quick-check/QuickCheckProvider";
import type { QuickCheckKind, QuickCheckModalProps, QuickCheckQuestion, QuickCheckSubmission } from "@/types/content";

type Step = "choose" | "intro" | "questions" | "result";
type SendState = "idle" | "sending" | "sent" | "error";

/** A = 2, B = 1, C = 0 (talimat §7.2). */
const POINTS = [2, 1, 0] as const;
const LETTERS = ["A", "B", "C"] as const;

const H = "m-0 font-display text-[clamp(26px,3vw,34px)] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink outline-none";
const TICK = (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="mt-[3px] flex-none">
    <path d="M4 10.5l4 4 8-9" fill="none" className="stroke-ink" strokeWidth="2.6" />
  </svg>
);
const QUIET_BUTTON = "cursor-pointer self-start bg-transparent py-2 text-[16px] text-muted underline";
const SOLID_BUTTON =
  "pkg-btn cursor-pointer border-2 border-ink bg-flare px-8 py-4 text-[18px] leading-[normal] font-bold text-ink";

interface AreaResult {
  index: number;
  name: string;
  score: number;
  max: number;
  note: string;
  firstStep?: string;
}

/** Alan puanları ve en zayıf üç alan (puana göre küçükten büyüğe, eşitlikte alan sırası). */
function scoreKind(kind: QuickCheckKind, answers: (number | null)[]) {
  const areas: AreaResult[] = kind.areas.map((area, index) => {
    const questions = kind.questions.map((q, i) => ({ q, i })).filter(({ q }) => q.area === index);
    const score = questions.reduce((sum, { i }) => sum + (answers[i] ?? 0), 0);
    // Soru bazında not ya da ilk adım yazılmışsa, alanın en düşük puanlı sorusunun notu ve ilk adımı.
    const detailed = questions.filter(({ q }) => q.note || q.firstStep);
    const lowest = detailed.sort((a, b) => (answers[a.i] ?? 0) - (answers[b.i] ?? 0) || a.i - b.i)[0]?.q;
    return {
      index,
      name: area.name,
      score,
      max: questions.length * 2,
      note: lowest?.note || area.note,
      ...(lowest?.firstStep ? { firstStep: lowest.firstStep } : {}),
    };
  });
  const total = areas.reduce((sum, area) => sum + area.score, 0);
  const weakest = [...areas].sort((a, b) => a.score - b.score || a.index - b.index).slice(0, 3);
  return { areas, total, weakest };
}

/**
 * Ücretsiz Ön Kontrol penceresi (talimat §7, onaylı demo "Main"): seçim,
 * giriş, 10 soru, sonuç. Sayfada yer kaplamaz; açan düğmeler
 * QuickCheckCta (hero, mobil alt çubuk). role="dialog" + aria-modal, odak
 * içeride döner, Escape ve kapat düğmesi kapatır, sayfa kaymaz, kapanınca
 * odak açan düğmeye döner (useDialogFocus). Durum sayfa yenilenene kadar
 * kalır: bileşen layout'ta hep bağlı, kapalıyken sadece çizilmez. Sunucuya
 * yalnızca e-posta gönderilince istek gider (POST /api/quick-check).
 */
export default function QuickCheckModal({ content, locale }: QuickCheckModalProps) {
  const { isOpen, close } = useQuickCheck();
  const booking = useBooking();
  const { ui, kinds, resultLabels, thresholds } = content;

  const [step, setStep] = useState<Step>("choose");
  const [kindIndex, setKindIndex] = useState(0);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [email, setEmail] = useState("");
  const [sendState, setSendState] = useState<SendState>("idle");

  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const labelId = useId();
  const emailId = useId();
  const onClose = useCallback(() => close(), [close]);

  // Açıldığı anda odaktaki eleman açan düğmedir; kapanınca oraya dönülür.
  if (isOpen && openerRef.current === null && typeof document !== "undefined") {
    openerRef.current = document.activeElement as HTMLElement | null;
  }
  useEffect(() => {
    if (!isOpen) {
      openerRef.current = null;
      firstRender.current = true;
    }
  }, [isOpen]);

  useDialogFocus(isOpen, dialogRef, openerRef, onClose);

  // Ekran ya da soru değişince odak yeni başlığa (ilk açılışta kapat düğmesinde kalır).
  useEffect(() => {
    if (!isOpen) return;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [isOpen, step, current]);

  if (!isOpen) return null;

  const kind = kinds[kindIndex] ?? kinds[0];
  const questionCount = kind.questions.length;

  const choose = (index: number) => {
    setKindIndex(index);
    setAnswers([]);
    setCurrent(0);
    setStep("intro");
  };
  const start = () => {
    setAnswers(Array<number | null>(questionCount).fill(null));
    setCurrent(0);
    setStep("questions");
  };
  const pick = (points: number) => {
    const next = [...answers];
    next[current] = points;
    setAnswers(next);
    if (current + 1 < questionCount) setCurrent(current + 1);
    else setStep("result");
  };
  const back = () => {
    if (current === 0) setStep("intro");
    else setCurrent(current - 1);
  };
  const restart = () => {
    setStep("choose");
    setAnswers([]);
    setCurrent(0);
    setSendState("idle");
  };
  const bookCall = () => {
    close();
    // Pencere kapanıp odak açan düğmeye döndükten sonra randevu penceresi açılsın.
    window.requestAnimationFrame(() => booking.open());
  };

  const result = step === "result" ? scoreKind(kind, answers) : null;
  const typeLabel = result
    ? result.total <= thresholds.lowMax
      ? resultLabels.low
      : result.total <= thresholds.midMax
        ? resultLabels.mid
        : resultLabels.high
    : "";

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!result || sendState === "sending") return;
    setSendState("sending");
    const body: QuickCheckSubmission = {
      email: email.trim(),
      locale,
      kind: kind.key,
      total: result.total,
      areaScores: result.areas.map((area) => area.score),
      weakest: result.weakest.map((area) => area.name),
    };
    try {
      const response = await fetch("/api/quick-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setSendState(response.ok ? "sent" : "error");
    } catch {
      setSendState("error");
    }
  };

  const question: QuickCheckQuestion | undefined = kind.questions[current];
  const options = question
    ? [question.answerA || ui.answerA, question.answerB || ui.answerB, question.answerC || ui.answerC]
    : [];

  return (
    <div className="qc-backdrop fixed inset-0 z-[120] flex items-center justify-center bg-[color-mix(in_srgb,var(--ink)_75%,transparent)] p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId}
        className="qc-window relative max-h-[92vh] w-full max-w-[720px] overflow-y-auto border-2 border-ink bg-paper p-[clamp(24px,4vw,40px)] text-ink shadow-[12px_12px_0_var(--flare)]"
      >
        <button
          type="button"
          aria-label={ui.closeLabel}
          onClick={close}
          className="absolute top-[10px] right-[10px] flex size-11 cursor-pointer items-center justify-center text-ink"
        >
          <CloseIcon className="size-5" strokeWidth="2.4" strokeLinecap="butt" />
        </button>
        <p id={labelId} className="m-0 mb-[18px] pr-10 font-mono text-[12px] leading-[normal] tracking-[0.06em] text-muted">
          {ui.eyebrow}
        </p>

        {step === "choose" && (
          <div className="flex flex-col gap-[18px]">
            <h2 ref={headingRef} tabIndex={-1} className={H}>
              {ui.chooseTitle}
            </h2>
            <p className="m-0 text-[16px] leading-[1.5] text-muted">{ui.chooseText}</p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-3">
              {kinds.map((k, i) => (
                <button
                  key={k.key}
                  type="button"
                  onClick={() => choose(i)}
                  className="qc-option min-h-24 cursor-pointer border-2 border-ink bg-white px-5 py-[18px] text-left text-ink"
                >
                  <span className="block font-display text-[21px] leading-[1.15] font-extrabold tracking-[-0.02em]">{k.title}</span>
                  <span className="mt-[6px] block text-[14px] leading-[1.4]">{k.description}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "intro" && (
          <div className="flex flex-col gap-[18px]">
            <h2 ref={headingRef} tabIndex={-1} className={H}>
              {kind.introTitle}
            </h2>
            <p className="m-0 text-[16px] leading-[1.5] text-muted">{ui.areasIntro}</p>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {kind.areas.map((area) => (
                <li key={area.name} className="border-[1.5px] border-ink bg-white px-3 py-[6px] text-[15px] leading-[normal] font-bold">
                  {area.name}
                </li>
              ))}
            </ul>
            <div className="border-2 border-ink bg-white px-5 py-[18px]">
              <p className="m-0 mb-[10px] font-bold">{ui.getTitle}</p>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[16px] leading-[1.45]">
                {ui.getItems.map((item) => (
                  <li key={item} className="flex gap-3">
                    {TICK}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="m-0 text-[14px] leading-[1.5] text-muted">{ui.introNote}</p>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={start} className={SOLID_BUTTON}>
                {ui.startLabel}
              </button>
              <button type="button" onClick={() => setStep("choose")} className={QUIET_BUTTON}>
                {ui.changeLabel}
              </button>
            </div>
          </div>
        )}

        {step === "questions" && question && (
          <div className="flex flex-col gap-[22px]">
            <div className="flex justify-between gap-3 text-[15px] leading-[normal] font-bold">
              <span>{kind.areas[question.area]?.name}</span>
              <span className="text-muted">{ui.counter.replace("{n}", String(current + 1))}</span>
            </div>
            <div className="h-2 bg-rule" aria-hidden="true">
              <div className="qc-bar h-2 bg-ink" style={{ width: `${((current + 1) / questionCount) * 100}%` }} />
            </div>
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="m-0 min-h-[2.5em] font-display text-[clamp(22px,2.3vw,29px)] leading-[1.25] font-bold tracking-[-0.02em] text-ink outline-none"
            >
              {question.text}
            </h2>
            <div className="flex flex-col gap-[10px]">
              {options.map((label, i) => (
                <button
                  key={LETTERS[i]}
                  type="button"
                  onClick={() => pick(POINTS[i])}
                  aria-pressed={answers[current] === POINTS[i]}
                  className="qc-option flex min-h-[58px] cursor-pointer items-center gap-[14px] border-2 border-ink bg-white px-5 py-4 text-left text-[18px] leading-[1.35] font-medium text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="qc-letter inline-flex size-7 flex-none items-center justify-center border-2 border-current text-[14px] font-bold"
                  >
                    {LETTERS[i]}
                  </span>
                  {label}
                </button>
              ))}
            </div>
            <button type="button" onClick={back} className={QUIET_BUTTON}>
              {current === 0 ? ui.backLabel : ui.prevLabel}
            </button>
          </div>
        )}

        {step === "result" && result && (
          <div className="flex flex-col gap-[22px]">
            <h2 ref={headingRef} tabIndex={-1} className="m-0 flex flex-wrap items-baseline gap-[14px] outline-none">
              <span className="font-display text-[64px] leading-none font-extrabold tracking-[-0.03em]">
                {result.total}
                <span className="text-[28px] text-muted">/{questionCount * 2}</span>
              </span>
              <span className="font-display text-[24px] leading-[1.2] font-bold tracking-[-0.02em]">{typeLabel}</span>
            </h2>
            <ul className="m-0 flex list-none flex-col gap-[10px] p-0">
              {result.areas.map((area) => (
                <li key={area.name} className="flex flex-wrap items-center gap-x-[14px] gap-y-1">
                  <span className="flex-[0_0_170px] text-[16px] leading-[1.35]">{area.name}</span>
                  <span className="h-[10px] flex-[1_1_140px] bg-rule" aria-hidden="true">
                    <span className="block h-[10px] bg-ink" style={{ width: `${area.max ? (area.score / area.max) * 100 : 0}%` }} />
                  </span>
                  <span className="flex-[0_0_36px] text-right text-[15px] font-bold">
                    {area.score}/{area.max}
                  </span>
                </li>
              ))}
            </ul>
            <div className="border-2 border-ink bg-white px-[18px] py-[6px]">
              <p className="m-0 pt-3 pb-1 font-mono text-[12px] leading-[normal] tracking-[0.06em] text-muted">{ui.weakestTitle}</p>
              <ol className="m-0 list-none p-0">
                {result.weakest.map((area, i) => (
                  <li key={area.name} className="border-b border-sand py-3 last:border-b-0">
                    <strong className="text-[17px]">
                      {i + 1}. {area.name}
                    </strong>
                    <p className="m-0 mt-1 text-[16px] leading-[1.5] text-muted">{area.note}</p>
                    {area.firstStep && (
                      <p className="m-0 mt-1 text-[16px] leading-[1.5] text-ink">
                        <strong>{ui.firstStepLabel}</strong> {area.firstStep}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            {sendState === "sent" ? (
              <p role="status" className="m-0 border-2 border-ink bg-white px-4 py-[14px] text-[16px]">
                {ui.successText}
              </p>
            ) : (
              <form onSubmit={send} className="flex flex-col gap-2">
                <label htmlFor={emailId} className="text-[16px] font-bold">
                  {ui.emailLabel}
                </label>
                <div className="flex flex-wrap gap-[10px]">
                  <input
                    id={emailId}
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={ui.emailPlaceholder}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="min-w-0 flex-[1_1_220px] rounded-none border-2 border-ink bg-white px-4 py-[15px] text-[17px] text-ink"
                  />
                  <button
                    type="submit"
                    disabled={sendState === "sending"}
                    className="pkg-btn cursor-pointer border-2 border-ink bg-flare px-7 py-[15px] text-[17px] leading-[normal] font-bold text-ink disabled:cursor-wait"
                  >
                    {ui.sendLabel}
                  </button>
                </div>
                <p className="m-0 text-[14px] leading-[1.5] text-muted">
                  {ui.consentText}{" "}
                  <Link href="/privacy" onClick={close} className="text-ink underline">
                    {ui.privacyLabel}
                  </Link>
                </p>
                {sendState === "error" && (
                  <p role="alert" className="m-0 text-[15px] font-bold text-negative">
                    {ui.errorText}
                  </p>
                )}
              </form>
            )}

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={bookCall}
                className="pkg-btn pkg-btn-ink cursor-pointer border-2 border-ink bg-ink px-6 py-[15px] text-[17px] leading-[normal] font-bold text-paper"
              >
                {ui.resultCta}
              </button>
              <button type="button" onClick={restart} className={QUIET_BUTTON.replace("self-start ", "")}>
                {ui.restartLabel}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
