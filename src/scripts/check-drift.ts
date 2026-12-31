/**
 * Drift kontrolü (brief v4 §6.5). Sitenin Sanity'den okuduğu içeriği,
 * sayfaların kullandığı aynı yükleyicilerle (src/sanity/lib/content.ts)
 * çeker ve src/content/*.ts'teki aynası ile alan alan karşılaştırır. Hem
 * veriyi hem eşleme kodunu doğrular.
 *
 * Kapsam: siteSettings (çerçeve, Next step, calLink), homePage (paketler
 * dahil, package ×2 ve Advisory şeridi), quickCheck, workPage, caseStudy ×2,
 * aboutPage, sparkSection, sparkFormat ×2, legalPage ×4 (metin ve SEO),
 * yayındaki Spark bölümlerinin hikâyesi (Bó, Fidor), karar blokları (Nuri),
 * sektör raporları (Bauspar, DORA, PSD3: src/content/sector/psd3-fida.json, KYC ve KYB: src/content/sector/kyc-kyb.json, Almanya KOBİ: src/content/sector/de-sme.json, Türkiye katılım haritası: src/content/sector/katilim-haritasi.json, Almanya bireysel bankacılık: src/content/sector/almanya-bireysel-bankacilik.json, İngiltere KOBİ: src/content/sector/uk-sme.json, Almanya'da online ödeme: src/content/sector/almanya-online-odeme.json).
 * Ayrıca canlıdaki bölümlerin (LIVE_EPISODE_IDS) Sanity'de hâlâ `published` olduğu.
 *
 * Sadece Sanity'de olanlar karşılaştırılmaz: görseller (vaka ekranları,
 * portre).
 *
 * Studio'da metin değiştirildiğinde bu kontrol farkı gösterir: ya
 * src/content güncellenir ya da fark bilinçli kabul edilir.
 *
 * Çalıştırma: npm run check:drift   (fark varsa exit code 1)
 */
import { chrome, nextStep } from "../content/chrome";
import { home } from "../content/home";
import { quickCheck } from "../content/quick-check";
import { cases, workPage } from "../content/work";
import { about } from "../content/about";
import { spark, sparkEpisodes } from "../content/spark";
import { nuri } from "../content/spark-nuri";
import { fidor } from "../content/spark-fidor";
import { yolt } from "../content/spark-yolt";
import { xinja } from "../content/spark-xinja";
import { bauspar } from "../content/spark-bauspar";
import { dora } from "../content/spark-dora";
import { psd3 } from "../content/spark-psd3";
import { kyc } from "../content/spark-kyc";
import { sme } from "../content/spark-sme";
import { katilim } from "../content/spark-katilim";
import { retail } from "../content/spark-retail";
import { uk } from "../content/spark-uk";
import { pay } from "../content/spark-pay";
import { legalSeo } from "../content/seo";
import * as impressum from "../content/legal/impressum";
import * as privacy from "../content/legal/privacy";
import * as cookies from "../content/legal/cookies";
import * as terms from "../content/legal/terms";
import { getAbout, getCases, getChrome, getHome, getQuickCheck, getSparkEpisodes, getSparkHub, getWorkPage } from "../sanity/lib/content";
import { sanityFetch } from "../sanity/lib/fetch";
import {
  LEGAL_PAGE_QUERY,
  LEGAL_PAGE_SEO_QUERY,
  toLegalPage,
  toLegalPageSeo,
} from "../sanity/lib/queries";
import type { LEGAL_PAGE_QUERYResult, LEGAL_PAGE_SEO_QUERYResult } from "../sanity/types";
import type { Locale } from "../types/content";

const LOCALES: Locale[] = ["en", "tr"];
/** Canlıda yayında olan bölümler. Yeni bölüm --publish-* ile canlıya alınınca buraya eklenir. */
const LIVE_EPISODE_IDS = [
  "sparkEpisode-01-bo",
  "sparkEpisode-the-last-day-02",
  "sparkEpisode-the-last-day-03",
  "sparkEpisode-the-last-day-04",
  "sparkEpisode-sector-reports-bauspar",
  "sparkEpisode-sector-reports-dora",
  "sparkEpisode-sector-reports-psd3-fida",
  "sparkEpisode-sector-reports-kyc-kyb",
  "sparkEpisode-sector-reports-de-sme",
  "sparkEpisode-sector-reports-katilim-haritasi",
  "sparkEpisode-sector-reports-almanya-bireysel-bankacilik",
  "sparkEpisode-sector-reports-almanya-online-odeme",
];
const diffs: string[] = [];

/** undefined alanları atan, karşılaştırılabilir kopya. */
const normalize = (value: unknown): unknown => JSON.parse(JSON.stringify(value ?? null));

function compare(path: string, sanity: unknown, mirror: unknown) {
  const a = normalize(sanity);
  const b = normalize(mirror);
  if (Array.isArray(a) || Array.isArray(b)) {
    const la = Array.isArray(a) ? a : [];
    const lb = Array.isArray(b) ? b : [];
    if (la.length !== lb.length) diffs.push(`${path}: length ${la.length} (Sanity) vs ${lb.length} (src/content)`);
    for (let i = 0; i < Math.min(la.length, lb.length); i++) compare(`${path}[${i}]`, la[i], lb[i]);
    return;
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of keys) compare(`${path}.${k}`, (a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]);
    return;
  }
  if (a !== b) diffs.push(`${path}:\n    Sanity:      ${JSON.stringify(a)}\n    src/content: ${JSON.stringify(b)}`);
}

/** Sadece Sanity'de olan alanları (görseller) karşılaştırmadan çıkarır. */
function omit<T extends object>(value: T, ...keys: string[]): Partial<T> {
  return Object.fromEntries(Object.entries(value).filter(([k]) => !keys.includes(k))) as Partial<T>;
}

async function main() {
  const [site, homeS, quickCheckS, workPageS, casesS, aboutS, sparkS] = await Promise.all([
    getChrome(),
    getHome(),
    getQuickCheck(),
    getWorkPage(),
    getCases(),
    getAbout(),
    getSparkHub(),
  ]);

  for (const l of LOCALES) {
    compare(`chrome.${l}`, site[l].chrome, chrome[l]);
    compare(`nextStep.${l}`, site[l].nextStep, nextStep[l]);
    compare(`calLink`, site[l].calLink, "mburakdikmen/quick-chat");

    const h = homeS[l];
    compare(`home.${l}`, { ...h, opening: omit(h.opening, "portraitSrc"), withMe: omit(h.withMe, "portraitSrc"), work: { ...h.work, featured: omit(h.work.featured, "screens") } }, {
      ...home[l],
      work: { ...home[l].work, featured: omit(home[l].work.featured, "screens") },
    });

    compare(`quickCheck.${l}`, quickCheckS[l], quickCheck[l]);
    compare(`workPage.${l}`, workPageS[l], workPage[l]);
    compare(`cases.${l}`, casesS[l].map((c) => omit(c, "screens", "publishedAt", "modifiedAt")), cases[l]);
    compare(`about.${l}`, omit(aboutS[l], "portraitSrc"), about[l]);
    compare(`spark.${l}`, sparkS[l], spark[l]);
  }

  const legal = { impressum, privacy, cookies, terms } as const;
  for (const slug of Object.keys(legal) as (keyof typeof legal)[]) {
    for (const l of LOCALES) {
      const [page, seo] = await Promise.all([
        sanityFetch<LEGAL_PAGE_QUERYResult>({ query: LEGAL_PAGE_QUERY, params: { locale: l, slug } }),
        sanityFetch<LEGAL_PAGE_SEO_QUERYResult>({ query: LEGAL_PAGE_SEO_QUERY, params: { locale: l, slug } }),
      ]);
      compare(`legal.${slug}.${l}`, toLegalPage(page), legal[slug][l]);
      const { title, description } = toLegalPageSeo(seo);
      compare(`legal.${slug}.seo.${l}`, { title, description }, legalSeo[l][slug]);
    }
  }

  // Spark bölüm hikâyeleri (anahtar EN bölüm slug'ı).
  const episodesS = await getSparkEpisodes();
  for (const l of LOCALES) {
    for (const [slug, story] of Object.entries(sparkEpisodes[l])) {
      const entry = episodesS.en.find((e) => e.slug === slug);
      const local = episodesS[l].find((e) => e.story.number === entry?.story.number);
      compare(`episode.${slug}.${l}`, local?.story, story);
    }
    const nuriS = episodesS[l].find((e) => e.layout === "decisions" && e.story.number === 2);
    compare(`episode.02-nuri.${l}`, nuriS?.story, nuri[l]);
    // Fidor taslakken (draft + previewLive) sadece önizleme ortamında okunur; yerelde de öyle.
    const fidorS = episodesS[l].find((e) => e.layout === "story" && e.story.number === 3);
    compare(`episode.fidor.${l}`, fidorS?.story, fidor[l]);
    // Yolt Fidor gibi: draft + previewLive iken sadece önizleme ortamında okunur.
    const yoltS = episodesS[l].find((e) => e.layout === "story" && e.story.number === 4);
    compare(`episode.yolt.${l}`, yoltS?.story, yolt[l]);
    const xinjaS = episodesS[l].find((e) => e.layout === "story" && e.story.number === 5);
    compare(`episode.xinja.${l}`, xinjaS?.story, xinja[l]);
    // Bauspar (sektör raporu) draft + previewLive iken sadece önizleme ortamında okunur.
    const bausparS = episodesS[l].find((e) => e.layout === "report");
    compare(`episode.bauspar.${l}`, bausparS?.story, bauspar[l]);
    // Sektör raporu Nº 02 DORA (layout "dora").
    const doraS = episodesS[l].find((e) => e.layout === "dora");
    compare(`episode.dora.${l}`, doraS?.story, dora[l]);
    // Sektör raporu Nº 03 PSD3, PSR ve FiDA (layout "psd3").
    const psd3S = episodesS[l].find((e) => e.layout === "psd3");
    compare(`episode.psd3-fida.${l}`, psd3S?.story, psd3[l]);
    // Sektör raporu Nº 04 KYC ve KYB (layout "kyc").
    const kycS = episodesS[l].find((e) => e.layout === "kyc");
    compare(`episode.kyc-kyb.${l}`, kycS?.story, kyc[l]);
    // Sektör raporu Nº 05 Almanya KOBİ bankacılığı (layout "sme").
    const smeS = episodesS[l].find((e) => e.layout === "sme");
    compare(`episode.de-sme.${l}`, smeS?.story, sme[l]);
    // Sektör raporu Nº 07 Türkiye katılım bankacılığı haritası (layout "katilim").
    const katilimS = episodesS[l].find((e) => e.layout === "katilim");
    compare(`episode.katilim-haritasi.${l}`, katilimS?.story, katilim[l]);
    // Sektör raporu Nº 08 Almanya bireysel bankacılık (layout "retail").
    const retailS = episodesS[l].find((e) => e.layout === "retail");
    compare(`episode.almanya-bireysel-bankacilik.${l}`, retailS?.story, retail[l]);
    // Sektör raporu Nº 09 İngiltere KOBİ bankacılığı (layout "uksme").
    const ukS = episodesS[l].find((e) => e.layout === "uksme");
    compare(`episode.uk-sme.${l}`, ukS?.story, uk[l]);
    // Sektör raporu Nº 10 Almanya'da online ödeme (layout "pay").
    const payS = episodesS[l].find((e) => e.layout === "pay");
    compare(`episode.almanya-online-odeme.${l}`, payS?.story, pay[l]);
  }

  // Yayın durumu: yerelde önizleme bayrağı açık olduğu için taslak bölüm de
  // okunur ve metin karşılaştırması temiz çıkar. Canlıdaki bölümlerin durumu
  // ayrıca kontrol edilir (14 Ekim 2026: bir tam seed Bauspar'ı draft'a çekti).
  const statuses = await sanityFetch<{ _id: string; status: string | null; previewLive: boolean | null }[]>({
    query: `*[_type == "sparkEpisode" && _id in $ids]{ _id, status, previewLive }`,
    params: { ids: LIVE_EPISODE_IDS },
  });
  for (const id of LIVE_EPISODE_IDS) {
    const doc = statuses.find((d) => d._id === id);
    if (doc?.status !== "published") diffs.push(`status.${id}: ${doc ? doc.status : "missing"} (Sanity) vs published (live)`);
    else if (doc.previewLive) diffs.push(`status.${id}: previewLive still set on a published episode`);
  }

  if (diffs.length) {
    console.error(`${diffs.length} difference(s) between Sanity and src/content:\n`);
    for (const d of diffs) console.error(`  ${d}`);
    process.exit(1);
  }
  console.log("No drift: Sanity matches src/content field by field.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
