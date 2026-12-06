/**
 * Paketler güncellemesinin (2026-12-04) Sanity belgeleri ve alanları, aynadan
 * (`src/content/packages.ts`, `quick-check.ts`, `home.ts`, `chrome.ts`,
 * `work.ts`). seed-paketler ve seed-v3 aynı kurucuları kullanır.
 *
 * İki grup:
 * - add: canlının henüz okumadığı yeni belge ve alanlar (paketler, Ön Kontrol,
 *   homePage hero/paket alanları, siteSettings.packagesLabel, caseStudy.slices).
 *   Her an yazılabilir.
 * - switch: canlının bugün de okuduğu alanlar (başlık, giriş metni, Bizimle
 *   çalışınca, bölüm etiketleri, SEO açıklaması). Yeni kod canlıya çıktıktan
 *   sonra yazılır.
 */
import type { SanityDocumentStub } from "next-sanity";

import { chrome, nextStep } from "../content/chrome";
import { home } from "../content/home";
import { packages } from "../content/packages";
import { quickCheck } from "../content/quick-check";
import { cases } from "../content/work";
import type { QuickCheckUi } from "../types/content";

let keyCounter = 0;
const key = () => `p${(keyCounter++).toString(36).padStart(4, "0")}`;

const ls = (en: string, tr: string) => ({ _type: "localeString" as const, en, tr });
const lt = (en: string, tr: string) => ({ _type: "localeText" as const, en, tr });

function zip<T, R>(en: readonly T[], tr: readonly T[], build: (en: T, tr: T, i: number) => R): (R & { _key: string })[] {
  if (en.length !== tr.length) throw new Error(`EN/TR length mismatch: ${en.length} vs ${tr.length}`);
  return en.map((item, i) => ({ _key: key(), ...build(item, tr[i], i) }));
}

const lsList = (en: readonly string[], tr: readonly string[]) => zip(en, tr, (e, t) => ls(e, t));
const titleTexts = (en: { title: string; text: string }[], tr: { title: string; text: string }[]) =>
  zip(en, tr, (e, t) => ({ _type: "titleText", title: ls(e.title, t.title), text: lt(e.text, t.text) }));

/** İki dilde de doluysa alan, değilse hiç. */
function optional<K extends string>(name: K, en: string | undefined, tr: string | undefined, make: typeof ls | typeof lt) {
  if (!en && !tr) return {};
  return { [name]: make(en ?? "", tr ?? "") } as Record<K, ReturnType<typeof make>>;
}

const EN = "en" as const;
const TR = "tr" as const;

export const PACKAGE_IDS = ["package-rontgen", "package-expansion"] as const;

/** Paket belgeleri (v2: iki); sabit _id ile createOrReplace, tekrar çalıştırmak kopya üretmez. */
export function packageDocs(): (SanityDocumentStub & { _id: string })[] {
  return packages[EN].map((e, i) => {
    const t = packages[TR][i];
    if (e.slug !== t.slug) throw new Error(`package order mismatch: ${e.slug} vs ${t.slug}`);
    const id = `package-${e.slug}`;
    if (!(PACKAGE_IDS as readonly string[]).includes(id)) throw new Error(`unexpected package id ${id}`);
    return {
      _id: id,
      _type: "package",
      order: e.order,
      slug: e.slug,
      label: ls(e.label, t.label),
      name: ls(e.name, t.name),
      promise: ls(e.promise, t.promise),
      ...optional("promiseHighlight", e.promiseHighlight, t.promiseHighlight, ls),
      audience: ls(e.audience, t.audience),
      items: zip(e.items, t.items, (ei, ti) => ({
        _type: "packageItem",
        ...optional("boldPart", ei.boldPart, ti.boldPart, ls),
        text: lt(ei.text, ti.text),
      })),
      ...optional("extraNote", e.extraNote, t.extraNote, lt),
      outcome: lt(e.outcome, t.outcome),
      ctaLabel: ls(e.ctaLabel, t.ctaLabel),
      ...optional("secondaryCtaLabel", e.secondaryCtaLabel, t.secondaryCtaLabel, ls),
      theme: e.theme,
      icon: e.icon,
    };
  });
}

const UI_LONG = new Set<keyof QuickCheckUi>(["consentText"]);

/** Tekil Ön Kontrol belgesi (`quickCheck`). */
export function quickCheckDoc(): SanityDocumentStub & { _id: string } {
  const e = quickCheck[EN];
  const t = quickCheck[TR];
  const ui: Record<string, unknown> = {};
  for (const k of Object.keys(e.ui) as (keyof QuickCheckUi)[]) {
    const ev = e.ui[k];
    const tv = t.ui[k];
    if (Array.isArray(ev) && Array.isArray(tv)) ui[k] = lsList(ev, tv);
    else if (typeof ev === "string" && typeof tv === "string") ui[k] = UI_LONG.has(k) ? lt(ev, tv) : ls(ev, tv);
    else throw new Error(`quickCheck.ui.${k}: EN/TR shape mismatch`);
  }
  return {
    _id: "quickCheck",
    _type: "quickCheck",
    title: "Ön Kontrol",
    ui,
    kinds: zip(e.kinds, t.kinds, (ek, tk) => {
      if (ek.key !== tk.key) throw new Error(`quickCheck kind order mismatch: ${ek.key} vs ${tk.key}`);
      return {
        _type: "quickCheckKind",
        key: ek.key,
        title: ls(ek.title, tk.title),
        description: ls(ek.description, tk.description),
        introTitle: ls(ek.introTitle, tk.introTitle),
        areas: zip(ek.areas, tk.areas, (ea, ta) => ({ _type: "quickCheckArea", name: ls(ea.name, ta.name), note: lt(ea.note, ta.note) })),
        questions: zip(ek.questions, tk.questions, (eq, tq) => {
          if (eq.area !== tq.area) throw new Error(`quickCheck ${ek.key}: area mismatch on "${eq.text}"`);
          return {
            _type: "quickCheckQuestion",
            area: eq.area,
            text: lt(eq.text, tq.text),
            ...optional("answerA", eq.answerA, tq.answerA, ls),
            ...optional("answerB", eq.answerB, tq.answerB, ls),
            ...optional("answerC", eq.answerC, tq.answerC, ls),
            ...optional("note", eq.note, tq.note, lt),
            ...optional("firstStep", eq.firstStep, tq.firstStep, lt),
          };
        }),
      };
    }),
    resultLabels: {
      low: ls(e.resultLabels.low, t.resultLabels.low),
      mid: ls(e.resultLabels.mid, t.resultLabels.mid),
      high: ls(e.resultLabels.high, t.resultLabels.high),
    },
    thresholds: { ...e.thresholds },
  };
}

/** homePage'in yeni alanları (canlı okumuyor). */
export function homeAddFields(): Record<string, unknown> {
  const e = home[EN];
  const t = home[TR];
  return {
    heroHighlightWord: ls(e.opening.highlightWord, t.opening.highlightWord),
    heroPrimaryCta: ls(e.opening.primaryCtaLabel, t.opening.primaryCtaLabel),
    heroSecondaryCta: ls(e.opening.secondaryCtaLabel, t.opening.secondaryCtaLabel),
    heroMicroLine: ls(e.opening.microLine, t.opening.microLine),
    packagesLabel: ls(e.packages.label, t.packages.label),
    packagesTitle: ls(e.packages.title, t.packages.title),
    packagesNote: lt(e.packages.note, t.packages.note),
    packagesAudienceLabel: ls(e.packages.audienceLabel, t.packages.audienceLabel),
    packagesOutcomeLabel: ls(e.packages.outcomeLabel, t.packages.outcomeLabel),
    retainerLabel: ls(e.packages.retainer.label, t.packages.retainer.label),
    retainerTitle: ls(e.packages.retainer.title, t.packages.retainer.title),
    retainerText: lt(e.packages.retainer.text, t.packages.retainer.text),
    retainerCta: ls(e.packages.retainer.ctaLabel, t.packages.retainer.ctaLabel),
  };
}

/** homePage'in canlının da okuduğu, değişen alanları. */
export function homeSwitchFields(): Record<string, unknown> {
  const e = home[EN];
  const t = home[TR];
  return {
    "seo.description": lt(e.seo.description, t.seo.description),
    "opening.headlineSentences": lsList(e.opening.headlineSentences, t.opening.headlineSentences),
    "opening.intro": lt(e.opening.intro, t.opening.intro),
    "opening.heroTextMobile": lt(e.opening.heroTextMobile, t.opening.heroTextMobile),
    "work.label": ls(e.work.label, t.work.label),
    "withMe.label": ls(e.withMe.label, t.withMe.label),
    "withMe.points": titleTexts(e.withMe.points, t.withMe.points),
  };
}

export function siteSettingsAddFields(): Record<string, unknown> {
  return { packagesLabel: ls(chrome[EN].packagesLabel, chrome[TR].packagesLabel) };
}

export function siteSettingsSwitchFields(): Record<string, unknown> {
  return {
    "nextStep.homeLabel": ls(nextStep.en.homeLabel, nextStep.tr.homeLabel),
    "seo.description": lt(home.en.seo.description, home.tr.seo.description),
  };
}

/** Vaka sayfası kadranının dilimleri (eski hizmet referanslarının yerine). */
export function caseSlicePatches(): { id: string; set: Record<string, unknown> }[] {
  return cases[EN].map((e) => ({ id: `caseStudy-${e.slug}`, set: { slices: [...e.slices] } }));
}
