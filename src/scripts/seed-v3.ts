/**
 * v2 sitesinin Sanity içeriği (brief v4 §6.2, §6.3). Kaynak src/content:
 * staging'in render ettiği aynı nesneler. Tekrar çalıştırmak güvenli:
 * belgeleri src/content'teki hale getirir.
 *
 * Dokunmadıkları: görseller (vaka ekranları, portre, OG), Imprint ve
 * Terms metni. Spark belgeleri yama ile yazılıyor: şemadan çıkmış eski
 * alanlar (canlıdaki eski kod hâlâ okuyor olabilir) yerinde kalıyor,
 * `npm run cleanup:v3` onları ayrıca siler.
 *
 * Çalıştırma:
 *   npm run seed:v3                  (SANITY_API_WRITE_TOKEN .env.local'dan)
 *   npm run seed:v3 -- --dry         (sadece yazılacak belgeleri listeler)
 *   npm run seed:v3 -- --only=spark  (sadece Spark belgeleri; Studio'da
 *                                     düzenlenmiş diğer sayfalara dokunmaz)
 *   npm run seed:v3 -- --only=newsletter  (sadece Spark bülteni metinleri ve gizlilik sayfasının gövdesi)
 *   npm run seed:v3 -- --only=spark-film  (sadece Spark filminin metin ve süre
 *                                     alanları; YouTube kimliklerine dokunmaz)
 *
 * Nuri (Nº 02) canlıya iki adımda çıkıyor; staging ve canlı aynı veri
 * setini okuduğu için:
 *   --preview-nuri   status coming + previewLive: staging yayındaki gibi
 *                    gösterir, canlı "sırada" kalır.
 *   --publish-nuri   status published, previewLive kalkar.
 * İkisi de yoksa bölümün durumuna dokunulmaz.
 *
 * Fidor (Nº 03) aynı mantıkla, ama önizlemede `draft` (canlıda hiç
 * görünmez, coming gibi linksiz satır da çıkmaz):
 *   --only=fidor     sadece Fidor belgesi yazılır (yoksa draft + previewLive
 *                    ile oluşturulur); diğer belgelere dokunulmaz.
 *   --publish-fidor  status published, previewLive kalkar.
 *
 * Yolt (Nº 04) Fidor ile aynı:
 *   --only=yolt      sadece Yolt belgesi yazılır (yoksa draft + previewLive
 *                    ile oluşturulur); diğer belgelere dokunulmaz.
 *   --publish-yolt   status published, previewLive kalkar.
 *
 * Xinja (Nº 05) Fidor ile aynı:
 *   --only=xinja      sadece Xinja belgesi yazılır (yoksa draft + previewLive
 *                    ile oluşturulur); diğer belgelere dokunulmaz.
 *   --publish-xinja   status published, previewLive kalkar.
 *
 * Sektör raporları Nº 01 (Bauspar) Fidor ile aynı: belge yoksa draft +
 * previewLive ile oluşturulur, durum sadece --publish-bauspar ile yazılır.
 * (14 Ekim 2026: patch her çalıştırmada "draft" yazıyordu; 13 Ekim'deki tam
 * seed canlıdaki raporu geri çekti.)
 *   --only=bauspar     sadece Bauspar belgesi yazılır; diğerlerine dokunulmaz.
 *   --publish-bauspar  status published, previewLive kalkar, eski "sırada" belgesi silinir.
 *
 * Sektör raporları Nº 02 (DORA, layout "dora") Bauspar ile aynı: belge yoksa
 * draft + previewLive ile oluşturulur, durum sadece --publish-dora ile yazılır.
 *   --only=dora     sadece DORA belgesi yazılır; diğerlerine dokunulmaz.
 *   --publish-dora  status published, previewLive kalkar (--only=dora ile birlikte).
 *
 * Sektör raporları Nº 03 (PSD3, PSR ve FiDA, layout "psd3") DORA ile aynı.
 * Gövde src/content/sector/psd3-fida.json; ana sayfa kartının link etiketi
 * belgenin cardLinkLabel alanında.
 *   --only=psd3-fida     sadece bu raporun belgesi yazılır; diğerlerine dokunulmaz.
 *   --publish-psd3-fida  status published, previewLive kalkar (--only=psd3-fida ile birlikte).
 *
 * Sektör raporları Nº 04 (KYC ve KYB, layout "kyc") PSD3 ile aynı.
 * Gövde src/content/sector/kyc-kyb.json.
 *   --only=kyc-kyb     sadece bu raporun belgesi yazılır; diğerlerine dokunulmaz.
 *   --publish-kyc-kyb  status published, previewLive kalkar (--only=kyc-kyb ile birlikte).
 *
 * Sektör raporları Nº 05 (Almanya KOBİ bankacılığı, layout "sme") PSD3 ile aynı.
 * Gövde src/content/sector/de-sme.json. Belge ilk oluşturulurken `gated: true`
 * (hesap ücretinden sonrası bülten kapısının arkasında); sonra Studio'nun.
 *   --only=de-sme     sadece bu raporun belgesi yazılır; diğerlerine dokunulmaz.
 *   --publish-de-sme  status published, previewLive kalkar (--only=de-sme ile birlikte).
 *
 * Sektör raporları Nº 07 (Türkiye katılım bankacılığı haritası, layout "katilim")
 * PSD3 ile aynı. Nº 06 İngiltere KOBİ raporunun taslağına ayrıldığı için 07.
 * Gövde src/content/sector/katilim-haritasi.json. Belge ilk oluşturulurken
 * `gated: true` (01 Tek ekranda harita'dan sonrası bülten kapısının arkasında).
 *   --only=katilim-haritasi     sadece bu raporun belgesi yazılır; diğerlerine dokunulmaz.
 *   --publish-katilim-haritasi  status published, previewLive kalkar (--only=katilim-haritasi ile birlikte).
 *
 * Sektör raporları Nº 08 (Almanya bireysel bankacılık, layout "retail")
 * Katılım ile aynı. Gövde src/content/sector/almanya-bireysel-bankacilik.json.
 * Belge ilk oluşturulurken `gated: true` (01 Tek ekranda harita'dan sonrası
 * bülten kapısının arkasında).
 *   --only=almanya-bireysel-bankacilik     sadece bu raporun belgesi yazılır; diğerlerine dokunulmaz.
 *   --publish-almanya-bireysel-bankacilik  status published, previewLive kalkar (--only=almanya-bireysel-bankacilik ile birlikte).
 *
 * Sektör raporları Nº 09 (İngiltere KOBİ bankacılığı, layout "uksme") Nº 05 ile aynı.
 * Gövde src/content/sector/uk-sme.json. Belge ilk oluşturulurken draft +
 * previewLive + `gated: true` (02 Oyuncular'dan sonrası bülten kapısının
 * arkasında): canlı kod draft'ı hiç okumaz, staging yayındaki gibi gösterir.
 *   --only=uk-sme     sadece bu raporun belgesi yazılır; diğerlerine dokunulmaz.
 *   --publish-uk-sme  status published, previewLive kalkar (--only=uk-sme ile birlikte).
 *
 * Koruma: canlıda `published` olan bir bölümü geri çekecek (durumunu
 * değiştirecek, previewLive koyacak ya da createOrReplace ile ezecek) her
 * çalıştırma, hiçbir şey yazmadan hata verir. Bilerek geri çekmek için
 * --allow-unpublish.
 */
import { createReadStream } from "node:fs";
import { createClient, type SanityDocumentStub } from "next-sanity";

import { apiVersion, dataset, projectId } from "../sanity/env";
import { chrome, nextStep, services } from "../content/chrome";
import { home } from "../content/home";
import { servicePages, servicesIndex } from "../content/services";
import { cases, workPage } from "../content/work";
import { about } from "../content/about";
import { spark, sparkEpisodes } from "../content/spark";
import { nuri } from "../content/spark-nuri";
import { dora } from "../content/spark-dora";
import { psd3 } from "../content/spark-psd3";
import { kyc } from "../content/spark-kyc";
import { sme } from "../content/spark-sme";
import { katilim } from "../content/spark-katilim";
import { retail } from "../content/spark-retail";
import { uk } from "../content/spark-uk";
import { fidor } from "../content/spark-fidor";
import { yolt } from "../content/spark-yolt";
import { xinja } from "../content/spark-xinja";
import { bauspar } from "../content/spark-bauspar";
import { legalSeo } from "../content/seo";
import { en as enPrivacy, tr as trPrivacy } from "../content/legal/privacy";
import { en as enCookies, tr as trCookies } from "../content/legal/cookies";
import type {
  HeroVideoContent,
  LegalBlock,
  LegalPage,
  PageSeoCopy,
  SparkChoiceOption,
  SparkDecisionEpisode,
  SparkReport,
  SparkDoraReport,
  SparkPsd3Report,
  SparkKycReport,
  SparkSmeReport,
  SparkKatilimReport,
  SparkRetailReport,
  SparkUkReport,
  SparkSourceLink,
  SparkStoryCard,
  SparkEpisodeStory,
} from "../types/content";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN (.env.local).");

const dry = process.argv.includes("--dry");
const onlySpark = process.argv.includes("--only=spark");
const previewNuri = process.argv.includes("--preview-nuri");
const publishNuri = process.argv.includes("--publish-nuri");
if (previewNuri && publishNuri) throw new Error("--preview-nuri and --publish-nuri are exclusive.");
const onlyFidor = process.argv.includes("--only=fidor");
const publishFidor = process.argv.includes("--publish-fidor");
const onlyYolt = process.argv.includes("--only=yolt");
const publishYolt = process.argv.includes("--publish-yolt");
const onlyXinja = process.argv.includes("--only=xinja");
const publishXinja = process.argv.includes("--publish-xinja");
const onlyBauspar = process.argv.includes("--only=bauspar");
const publishBauspar = process.argv.includes("--publish-bauspar");
const onlyDora = process.argv.includes("--only=dora");
const publishDora = process.argv.includes("--publish-dora");
if (publishDora && !onlyDora) throw new Error("--publish-dora needs --only=dora.");
const onlyPsd3 = process.argv.includes("--only=psd3-fida");
const publishPsd3 = process.argv.includes("--publish-psd3-fida");
if (publishPsd3 && !onlyPsd3) throw new Error("--publish-psd3-fida needs --only=psd3-fida.");
const onlyKyc = process.argv.includes("--only=kyc-kyb");
const publishKyc = process.argv.includes("--publish-kyc-kyb");
if (publishKyc && !onlyKyc) throw new Error("--publish-kyc-kyb needs --only=kyc-kyb.");
const onlySme = process.argv.includes("--only=de-sme");
const publishSme = process.argv.includes("--publish-de-sme");
if (publishSme && !onlySme) throw new Error("--publish-de-sme needs --only=de-sme.");
const onlyKatilim = process.argv.includes("--only=katilim-haritasi");
const publishKatilim = process.argv.includes("--publish-katilim-haritasi");
if (publishKatilim && !onlyKatilim) throw new Error("--publish-katilim-haritasi needs --only=katilim-haritasi.");
const onlyRetail = process.argv.includes("--only=almanya-bireysel-bankacilik");
const publishRetail = process.argv.includes("--publish-almanya-bireysel-bankacilik");
if (publishRetail && !onlyRetail) throw new Error("--publish-almanya-bireysel-bankacilik needs --only=almanya-bireysel-bankacilik.");
const onlyUk = process.argv.includes("--only=uk-sme");
const publishUk = process.argv.includes("--publish-uk-sme");
if (publishUk && !onlyUk) throw new Error("--publish-uk-sme needs --only=uk-sme.");
/** Sadece ana sayfa açılışının video ve kanıt satırı alanları (YouTube kimliklerine dokunmaz). */
const onlyHomeHero = process.argv.includes("--only=home-hero");
/** Sadece ana sayfa Four services halkasındaki videonun metinleri (YouTube kimliklerine dokunmaz). */
const onlyServicesVideo = process.argv.includes("--only=services-video");
/** Spark bülteni metinleri (sparkSection.newsletter) ve footer linki. */
function newsletterFields() {
  const e = spark[EN].newsletter;
  const t = spark[TR].newsletter;
  return Object.fromEntries((Object.keys(e) as (keyof typeof e)[]).map((k) => [k, ls(e[k], t[k])]));
}

/** Sadece bülten metinleri (--only=newsletter): sparkSection.newsletter ve footer.newsletterLabel; başka alana dokunmaz. */
function newsletterPatches() {
  return [
    { id: "sparkSection", set: { newsletter: newsletterFields() }, unset: ["sparkFilm.homeButtonLabel"] },
    // Kullanılmayan eski Spark bölümü metinleri.
    { id: "homePage", set: {}, unset: ["spark.label", "spark.heading", "spark.text", "spark.linkLabel"] },
    // Footer linki yerine footer şeridi geldi: eski alan kalkar.
    { id: "siteSettings", set: {}, unset: ["footer.newsletterLabel"] },
  ];
}

/** Sadece Spark filminin metin alanları (YouTube kimliklerine dokunmaz). */
const onlySparkFilm = process.argv.includes("--only=spark-film");
const onlyNewsletter = process.argv.includes("--only=newsletter");
/**
 * Ana sayfa fspark9 imaj filmi + "biz" dili (--only=brand-voice): ana sayfa
 * filmi (kimliklerle), About'un kendi tanıtım filmi (kimliklerle) ve "ben"den
 * "biz"e geçen metin alanları. Kanıt satırına ve görsellere dokunmaz.
 */
const onlyBrandVoice = process.argv.includes("--only=brand-voice");
const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

/** Canlıya çıkış günü: Bó'nun yayın tarihi (brief §6.2). */
const LAUNCH_DATE = "2026-09-24";
/** Nuri'nin yayın tarihi (canlıya çıktığı gün; home.ts kartıyla aynı). */
const NURI_PUBLISHED = "2026-09-29";
/** Fidor'un yayın tarihi (staging'e çıktığı gün; canlıya çıkışta güncellenebilir). */
const FIDOR_PUBLISHED = "2026-10-02";
/** Yolt'un yayın tarihi (staging'e çıktığı gün). */
const YOLT_PUBLISHED = "2026-10-07";
/** Xinja'un yayın tarihi. */
const XINJA_PUBLISHED = "2026-10-27";
/** Bauspar raporunun yayın tarihi (staging'e çıktığı gün; veriler 5 Ekim 2026'da kontrol edildi). */
const BAUSPAR_PUBLISHED = "2026-10-05";
/** DORA raporunun yayın tarihi (canlıya çıktığı gün). */
const DORA_PUBLISHED = "2026-10-16";
/** PSD3, PSR ve FiDA raporunun yayın tarihi (canlıya çıktığı gün; durum 26 Ekim 2026'da kontrol edildi). */
const PSD3_PUBLISHED = "2026-10-27";
/** KYC ve KYB raporunun yayın tarihi (canlıya çıktığı gün; bilgiler 2 Kasım 2026'da kontrol edildi). */
const KYC_PUBLISHED = "2026-11-02";
/** Almanya KOBİ bankacılığı raporunun yayın tarihi (canlıya çıktığı gün; taslak 1 Ekim 2026 verisi). */
const SME_PUBLISHED = "2026-11-06";
/** Türkiye katılım bankacılığı haritasının yayın tarihi (canlıya çıktığı gün; banka verisi 30 Haziran 2026). */
const KATILIM_PUBLISHED = "2026-12-02";
/** Almanya bireysel bankacılık raporunun yayın tarihi (canlıya çıktığı gün; faiz ilanları 2026 sonbaharı). */
const RETAIL_PUBLISHED = "2026-12-03";
/** İngiltere KOBİ bankacılığı raporunun yayın tarihi (canlıya çıktığı gün; veriler 19 Kasım 2026 itibarıyla). */
const UK_PUBLISHED = "2026-12-03";

// ─── Yardımcılar ──────────────────────────────────────────────────

let keyCounter = 0;
const key = () => `k${(keyCounter++).toString(36).padStart(4, "0")}`;

const ls = (en: string, tr: string) => ({ _type: "localeString" as const, en, tr });
const lt = (en: string, tr: string) => ({ _type: "localeText" as const, en, tr });

/** İki paralel dizi, her eleman için bir nesne. */
function zip<T, R>(en: T[], tr: T[], build: (en: T, tr: T, i: number) => R): (R & { _key: string })[] {
  if (en.length !== tr.length) throw new Error(`EN/TR length mismatch: ${en.length} vs ${tr.length}`);
  return en.map((item, i) => ({ _key: key(), ...build(item, tr[i], i) }));
}

const lsList = (en: string[], tr: string[]) => zip(en, tr, (e, t) => ls(e, t));

const seo = (en: PageSeoCopy, tr: PageSeoCopy) => ({
  _type: "seo" as const,
  title: ls(en.title, tr.title),
  description: lt(en.description, tr.description),
});

const titleTexts = (en: { title: string; text: string }[], tr: { title: string; text: string }[]) =>
  zip(en, tr, (e, t) => ({ _type: "titleText", title: ls(e.title, t.title), text: lt(e.text, t.text) }));

const figures = (en: { value: string; label: string }[], tr: { value: string; label: string }[]) =>
  zip(en, tr, (e, t) => ({ _type: "figure", value: ls(e.value, t.value), label: ls(e.label, t.label) }));

const navLinks = (en: { label: string; href: unknown }[], tr: { label: string; href: unknown }[]) =>
  zip(en, tr, (e, t) => ({ _type: "navLink", label: ls(e.label, t.label), href: String(e.href) }));

const ref = (id: string) => ({ _type: "reference" as const, _ref: id, _key: key() });

const EN = "en" as const;
const TR = "tr" as const;

// ─── Belgeler ─────────────────────────────────────────────────────

function siteSettingsPatch() {
  const e = chrome[EN];
  const t = chrome[TR];
  return {
    brandName: e.brandName,
    homeLabel: ls(e.homeLabel, t.homeLabel),
    servicesLabel: ls(e.servicesLabel, t.servicesLabel),
    nav: navLinks(e.nav, t.nav),
    servicesMenu: { label: ls(e.servicesMenu.label, t.servicesMenu.label), heading: ls(e.servicesMenu.heading, t.servicesMenu.heading) },
    bookLabel: ls(e.bookLabel, t.bookLabel),
    menuLabel: ls(e.menuLabel, t.menuLabel),
    menuOpenLabel: ls(e.menuOpenLabel, t.menuOpenLabel),
    menuCloseLabel: ls(e.menuCloseLabel, t.menuCloseLabel),
    footer: {
      email: e.footer.email,
      linkedinHref: e.footer.linkedinHref,
      linkedinLabel: e.footer.linkedinLabel,
      legalLinks: navLinks(e.footer.legalLinks, t.footer.legalLinks),
      copyright: e.footer.copyright,
    },
    booking: {
      calLink: "mburakdikmen/quick-chat",
      title: ls(e.booking.title, t.booking.title),
      meta: ls(e.booking.meta, t.booking.meta),
      closeLabel: ls(e.booking.closeLabel, t.booking.closeLabel),
      poweredBy: ls(e.booking.poweredBy, t.booking.poweredBy),
    },
    nextStep: {
      label: ls(nextStep.en.label, nextStep.tr.label),
      homeLabel: ls(nextStep.en.homeLabel, nextStep.tr.homeLabel),
      headlineLead: ls(nextStep.en.headlineLead, nextStep.tr.headlineLead),
      headlineCut: ls(nextStep.en.headlineCut, nextStep.tr.headlineCut),
      steps: lsList(nextStep.en.steps, nextStep.tr.steps),
      ctaLabel: ls(nextStep.en.ctaLabel, nextStep.tr.ctaLabel),
    },
    legal: {
      backLabel: ls(e.legal.backLabel, t.legal.backLabel),
      tabsLabel: ls(e.legal.tabsLabel, t.legal.tabsLabel),
      tabs: navLinks(e.legal.tabs, t.legal.tabs),
    },
    "seo.title": ls(home.en.seo.title, home.tr.seo.title),
    "seo.description": lt(home.en.seo.description, home.tr.seo.description),
  };
}

/**
 * Açılışın video ve kanıt satırı alanları. YouTube kimlikleri yazılmaz: onları
 * Burak Studio'dan giriyor (aynada boş), seed onları silmez.
 */
function homeHeroOpening() {
  const e = home[EN].opening;
  const t = home[TR].opening;
  const [eBank, eUsers, eLive] = e.proof ?? [];
  const [tBank, tUsers, tLive] = t.proof ?? [];
  return {
    heroTextMobile: lt(e.heroTextMobile, t.heroTextMobile),
    showProof: Boolean(e.proof),
    bankCount: eBank.value,
    bankCountLabel: ls(eBank.label, tBank.label),
    proofCase: { _type: "reference", _ref: "caseStudy-insha" },
    proofUsersLabel: ls(eUsers.label, tUsers.label),
    proofLiveLabel: ls(eLive.label, tLive.label),
  };
}

function homeHeroVideo() {
  const e = home[EN].heroVideo;
  const t = home[TR].heroVideo;
  return {
    durationLabel: e.durationLabel,
    buttonLabel: ls(e.buttonLabel, t.buttonLabel),
    ariaLabel: ls(e.ariaLabel, t.ariaLabel),
    title: ls(e.title, t.title),
    caption: ls(e.caption, t.caption),
    closeLabel: ls(e.closeLabel, t.closeLabel),
  };
}

function homeServicesVideo() {
  const e = home[EN].servicesVideo;
  const t = home[TR].servicesVideo;
  return {
    durationLabel: e.durationLabel,
    buttonLabel: ls(e.buttonLabel, t.buttonLabel),
    ariaLabel: ls(e.ariaLabel, t.ariaLabel),
    title: ls(e.title, t.title),
  };
}

/** Sadece hizmetler videosunun metin alanları; YouTube kimliklerine dokunmaz. */
function homeServicesVideoPatch() {
  const set: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(homeServicesVideo())) set[`servicesVideo.${k}`] = v;
  return { id: "homePage", set };
}

/** Tanıtım filmi alanları, YouTube kimlikleriyle birlikte. */
function introFilm(e: HeroVideoContent, t: HeroVideoContent) {
  return {
    youtubeIdEn: e.youtubeId,
    youtubeIdTr: t.youtubeId,
    durationLabel: e.durationLabel,
    buttonLabel: ls(e.buttonLabel, t.buttonLabel),
    ariaLabel: ls(e.ariaLabel, t.ariaLabel),
    title: ls(e.title, t.title),
    caption: ls(e.caption, t.caption),
    closeLabel: ls(e.closeLabel, t.closeLabel),
  };
}

function brandVoicePatches() {
  const e = home[EN];
  const t = home[TR];
  const zeroToLive = servicePageDocs().find((d) => d._id === "servicePage-zero-to-live");
  if (!zeroToLive) throw new Error("servicePage-zero-to-live missing");
  return [
    {
      id: "homePage",
      set: {
        "seo.description": lt(e.seo.description, t.seo.description),
        "opening.eyebrowParts": lsList(e.opening.eyebrowParts, t.opening.eyebrowParts),
        "opening.headlineSentences": lsList(e.opening.headlineSentences, t.opening.headlineSentences),
        "opening.intro": lt(e.opening.intro, t.opening.intro),
        "opening.secondaryLinkLabel": ls(e.opening.secondaryLinkLabel, t.opening.secondaryLinkLabel),
        "opening.heroTextMobile": lt(e.opening.heroTextMobile, t.opening.heroTextMobile),
        heroVideo: introFilm(e.heroVideo, t.heroVideo),
        "startWhereYouAre.text": lt(e.startWhereYouAre.text, t.startWhereYouAre.text),
        "withMe.label": ls(e.withMe.label, t.withMe.label),
        "withMe.points": titleTexts(e.withMe.points, t.withMe.points),
      },
    },
    { id: "aboutPage", set: { introVideo: introFilm(about[EN].introVideo, about[TR].introVideo) } },
    { id: "servicePage-zero-to-live", set: { steps: zeroToLive.steps } },
    { id: "sparkEpisode-01-bo", set: { "finalQuestion.options": storySet(sparkEpisodes.en["01-bo"], sparkEpisodes.tr["01-bo"]).finalQuestion.options } },
  ];
}

function homeHeroPatch() {
  const set: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(homeHeroOpening())) set[`opening.${k}`] = v;
  for (const [k, v] of Object.entries(homeHeroVideo())) set[`heroVideo.${k}`] = v;
  return { id: "homePage", set };
}

function homeDoc(): SanityDocumentStub {
  const e = home[EN];
  const t = home[TR];
  const featuredId = `caseStudy-${e.work.featured.slug}`;
  return {
    _id: "homePage",
    _type: "homePage",
    title: "Home",
    seo: seo(e.seo, t.seo),
    opening: {
      eyebrowParts: lsList(e.opening.eyebrowParts, t.opening.eyebrowParts),
      headlineSentences: lsList(e.opening.headlineSentences, t.opening.headlineSentences),
      cutWord: ls(e.opening.cutWord, t.opening.cutWord),
      intro: lt(e.opening.intro, t.opening.intro),
      ctaLabel: ls(e.opening.ctaLabel, t.opening.ctaLabel),
      secondaryLinkLabel: ls(e.opening.secondaryLinkLabel, t.opening.secondaryLinkLabel),
      portraitAlt: ls(e.opening.portraitAlt, t.opening.portraitAlt),
      ...homeHeroOpening(),
    },
    heroVideo: homeHeroVideo(),
    servicesVideo: homeServicesVideo(),
    startWhereYouAre: {
      label: ls(e.startWhereYouAre.label, t.startWhereYouAre.label),
      heading: ls(e.startWhereYouAre.heading, t.startWhereYouAre.heading),
      text: lt(e.startWhereYouAre.text, t.startWhereYouAre.text),
      items: titleTexts(e.startWhereYouAre.items, t.startWhereYouAre.items),
    },
    fourServices: {
      label: ls(e.fourServices.label, t.fourServices.label),
      heading: ls(e.fourServices.heading, t.fourServices.heading),
      intro: lt(e.fourServices.intro, t.fourServices.intro),
    },
    work: {
      label: ls(e.work.label, t.work.label),
      heading: ls(e.work.heading, t.work.heading),
      allLinkLabel: ls(e.work.allLinkLabel, t.work.allLinkLabel),
      featured: {
        caseStudy: { _type: "reference", _ref: featuredId },
        label: ls(e.work.featured.label, t.work.featured.label),
        heading: ls(e.work.featured.heading, t.work.featured.heading),
        text: lt(e.work.featured.text, t.work.featured.text),
        figures: figures(e.work.featured.figures, t.work.featured.figures),
        linkLabel: ls(e.work.featured.linkLabel, t.work.featured.linkLabel),
      },
      rows: zip(e.work.rows, t.work.rows, (er, tr) => ({
        _type: "caseRow",
        caseStudy: { _type: "reference", _ref: `caseStudy-${er.slug}` },
        line: lt(er.line, tr.line),
        tags: ls(er.tags, tr.tags),
      })),
      alsoLabel: ls(e.work.alsoLabel, t.work.alsoLabel),
      also: titleTexts(e.work.also, t.work.also),
    },
    withMe: {
      label: ls(e.withMe.label, t.withMe.label),
      heading: ls(e.withMe.heading, t.withMe.heading),
      text: lt(e.withMe.text, t.withMe.text),
      points: titleTexts(e.withMe.points, t.withMe.points),
      portraitAlt: ls(e.withMe.portraitAlt, t.withMe.portraitAlt),
    },
    spark: {
      cardLinkLabel: ls(sharedLinkLabel(e), sharedLinkLabel(t)),
    },
  };
}

function servicesPageDoc(): SanityDocumentStub {
  const e = servicesIndex[EN];
  const t = servicesIndex[TR];
  const pe = servicePages[EN][0];
  const pt = servicePages[TR][0];
  return {
    _id: "servicesPage",
    _type: "servicesPage",
    title: "Services page",
    seo: seo(e.seo, t.seo),
    backLabel: ls(e.backLabel, t.backLabel),
    opening: {
      label: ls(e.opening.label, t.opening.label),
      heading: ls(e.opening.heading, t.opening.heading),
      intro: lt(e.opening.intro, t.opening.intro),
    },
    servicePageLabels: {
      backLabel: ls(pe.backLabel, pt.backLabel),
      stepsLabel: ls(pe.stepsLabel, pt.stepsLabel),
      otherServicesLabel: ls(pe.otherServicesLabel, pt.otherServicesLabel),
      keepLabel: ls(pe.keepLabel, pt.keepLabel),
      ctaLabel: ls(pe.ctaLabel, pt.ctaLabel),
    },
  };
}

function servicePageDocs(): SanityDocumentStub[] {
  return servicePages[EN].map((e, i) => {
    const t = servicePages[TR][i];
    const se = services[EN][i];
    const st = services[TR][i];
    if (t.slug !== e.slug || se.slug !== e.slug || st.slug !== e.slug) throw new Error(`Service order mismatch at ${i}`);
    return {
      _id: `servicePage-${e.slug}`,
      _type: "servicePage",
      slug: e.slug,
      order: i + 1,
      name: ls(se.name, st.name),
      shortLine: lt(se.shortLine, st.shortLine),
      audience: ls(se.audience, st.audience),
      slices: [...se.slices],
      seo: seo(e.seo, t.seo),
      opening: {
        label: ls(e.opening.label, t.opening.label),
        heading: ls(e.opening.heading, t.opening.heading),
        intro: lt(e.opening.intro, t.opening.intro),
      },
      steps: zip(e.steps, t.steps, (es, ts) => ({
        _type: "serviceStep",
        ...(es.title ? { title: ls(es.title, ts.title ?? "") } : {}),
        line: lt(es.line, ts.line),
        slices: [...es.slices],
      })),
      keep: lt(e.keep, t.keep),
    };
  });
}

function workPageDoc(): SanityDocumentStub {
  const e = workPage[EN];
  const t = workPage[TR];
  const pick = (k: keyof typeof e) => ls(String(e[k]), String(t[k]));
  return {
    _id: "workPage",
    _type: "workPage",
    title: "Work page",
    seo: seo(e.seo, t.seo),
    backLabel: pick("backLabel"),
    label: pick("label"),
    heading: pick("heading"),
    lead: lt(e.lead, t.lead),
    readLabel: pick("readLabel"),
    caseLabel: pick("caseLabel"),
    caseBackLabel: pick("caseBackLabel"),
    sourcesLabel: pick("sourcesLabel"),
    nextCaseLabel: pick("nextCaseLabel"),
  };
}

/** Vaka alanları; ekranlar (screens) ve _id korunuyor, eski alanlar siliniyor. */
function casePatches() {
  return cases[EN].map((e, i) => {
    const t = cases[TR][i];
    return {
      id: `caseStudy-${e.slug}`,
      set: {
        slug: e.slug,
        order: i + 1,
        seo: seo(e.seo, t.seo),
        name: ls(e.name, t.name),
        subtitle: lt(e.subtitle, t.subtitle),
        market: ls(e.market, t.market),
        tags: ls(e.tags, t.tags),
        services: e.services.map((slug) => ref(`servicePage-${slug}`)),
        problem: { label: ls(e.problem.label, t.problem.label), lead: lt(e.problem.lead, t.problem.lead), body: lt(e.problem.body, t.problem.body) },
        actions: { label: ls(e.actions.label, t.actions.label), items: lsList(e.actions.items, t.actions.items) },
        delivered: {
          label: ls(e.delivered.label, t.delivered.label),
          lead: lt(e.delivered.lead, t.delivered.lead),
          body: lt(e.delivered.body, t.delivered.body),
        },
        figures: figures(e.figures ?? [], t.figures ?? []),
        proof: { value: ls(e.proof.value, t.proof.value), label: ls(e.proof.label, t.proof.label) },
        sources: [...e.sources],
      },
      unset: ["location", "body", "coverImage", "problemHeading", "actionsHeading", "deliveredHeading", "detailEyebrow", "detailIntro", "logo"],
    };
  });
}

function aboutDoc(): SanityDocumentStub {
  const e = about[EN];
  const t = about[TR];
  const card = (ec: { label: string; lead: string; body: string }, tc: typeof ec) => ({
    label: ls(ec.label, tc.label),
    lead: lt(ec.lead, tc.lead),
    body: lt(ec.body, tc.body),
  });
  return {
    _id: "aboutPage",
    _type: "aboutPage",
    title: "About page",
    seo: seo(e.seo, t.seo),
    backLabel: ls(e.backLabel, t.backLabel),
    label: ls(e.label, t.label),
    hero: {
      headlineSentences: lsList(e.hero.headlineSentences, t.hero.headlineSentences),
      cutWord: ls(e.hero.cutWord, t.hero.cutWord),
    },
    pair: zip(e.pair, t.pair, (ec, tc) => ({ _type: "storyCard", ...card(ec, tc) })),
    result: card(e.result, t.result),
    whyNine: { label: ls(e.whyNine.label, t.whyNine.label), text: lt(e.whyNine.text, t.whyNine.text) },
    portraitAlt: ls(e.portraitAlt, t.portraitAlt),
    introVideo: introFilm(e.introVideo, t.introVideo),
  };
}

/** Spark filmi (Spark sayfası açılış kartı ve ana sayfa düğmesi): metinler ve süre. YouTube kimliklerine dokunmaz. */
function sparkFilmFields() {
  const e = spark[EN].film;
  const t = spark[TR].film;
  return {
    durationLabel: e.durationLabel,
    buttonLabel: ls(e.buttonLabel, t.buttonLabel),
    ariaLabel: ls(e.ariaLabel, t.ariaLabel),
    modalTitle: ls(e.modalTitle, t.modalTitle),
    closeLabel: ls(e.closeLabel, t.closeLabel),
  };
}

/** Sadece Spark filminin metin alanları (--only=spark-film); YouTube kimliklerine dokunmaz. */
function sparkFilmPatch() {
  const set: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(sparkFilmFields())) set[`sparkFilm.${k}`] = v;
  set.exploreLabel = ls(spark[EN].exploreLabel, spark[TR].exploreLabel);
  return { id: "sparkSection", set };
}

/** Spark bölümü yama ile: bölüm etiketleri tek tek (eski anahtarlar canlı kod için yerinde kalır). */
function sparkSectionPatch() {
  const e = spark[EN];
  const t = spark[TR];
  const pick = (k: "bigWord" | "heading" | "tickerTail" | "formatsLabel" | "exploreLabel" | "readLabel" | "backLabel" | "sparkLabel" | "launchDateLabel") =>
    ls(e[k], t[k]);
  const episode = Object.fromEntries(
    (Object.keys(e.episode) as (keyof typeof e.episode)[]).map((k) => [`episode.${k}`, ls(e.episode[k], t.episode[k])]),
  );
  return {
    id: "sparkSection",
    set: {
      title: "Spark",
      seo: seo(e.seo, t.seo),
      bigWord: pick("bigWord"),
      heading: pick("heading"),
      tickerItems: lsList(e.tickerItems, t.tickerItems),
      tickerTail: pick("tickerTail"),
      formatsLabel: pick("formatsLabel"),
      exploreLabel: pick("exploreLabel"),
      readLabel: pick("readLabel"),
      backLabel: pick("backLabel"),
      sparkLabel: pick("sparkLabel"),
      launchDateLabel: pick("launchDateLabel"),
      ...Object.fromEntries(Object.entries(sparkFilmFields()).map(([k, v]) => [`sparkFilm.${k}`, v])),
      newsletter: newsletterFields(),
      ...episode,
    },
  };
}

const FORMAT_IDS = ["sparkFormat-the-last-day", "sparkFormat-sector-reports"];
const SINGULAR = [ls("The Last Day", "Son Gün"), ls("Sector report", "Sektör raporu")];

function formatSets() {
  return spark[EN].formats.map((e, i) => {
    const t = spark[TR].formats[i];
    const opt = (en?: string, tr?: string) => (en ? ls(en, tr ?? "") : undefined);
    return {
      id: FORMAT_IDS[i],
      set: {
        number: Number(e.number),
        orderRank: i + 1,
        name: ls(e.name, t.name),
        singularName: SINGULAR[i],
        slug: { _type: "localeSlug", en: { _type: "slug", current: e.slug }, tr: { _type: "slug", current: t.slug } },
        status: e.status,
        seo: seo(e.seo, t.seo),
        description: lt(e.description, t.description),
        ...(opt(e.openLabel, t.openLabel) ? { openLabel: opt(e.openLabel, t.openLabel) } : {}),
        ...(opt(e.preparingLine, t.preparingLine) ? { preparingLine: opt(e.preparingLine, t.preparingLine) } : {}),
        ...(e.comingIssues[0] && t.comingIssues[0]
          ? { comingLabel: ls(e.comingIssues[0].statusLabel, t.comingIssues[0].statusLabel) }
          : {}),
        allIssuesLabel: ls(e.allIssuesLabel, t.allIssuesLabel),
        daysUnit: ls(e.daysUnit, t.daysUnit),
        line: lt(e.line, t.line),
        ...(opt(e.startLabel, t.startLabel) ? { startLabel: opt(e.startLabel, t.startLabel) } : {}),
        ...(opt(e.howLabel, t.howLabel) ? { howLabel: opt(e.howLabel, t.howLabel) } : {}),
        ...(opt(e.howHeading, t.howHeading) ? { howHeading: opt(e.howHeading, t.howHeading) } : {}),
        howSteps: zip(e.howSteps, t.howSteps, (es, ts) => ({ _type: "sparkHowStep", title: ls(es.title, ts.title), body: lt(es.body, ts.body) })),
        episodesLabel: ls(e.episodesLabel, t.episodesLabel),
        ...(opt(e.closeHeading, t.closeHeading) ? { closeHeading: opt(e.closeHeading, t.closeHeading) } : {}),
      },
      unset: [
        "subjectLine", "whatIsInside", "statusLineSingular", "statusLinePlural", "hookLabel", "hero", "label",
        ...(e.startLabel ? [] : ["startLabel"]),
        ...(e.howLabel ? [] : ["howLabel"]),
        ...(e.howHeading ? [] : ["howHeading"]),
        ...(e.closeHeading ? [] : ["closeHeading"]),
      ],
    };
  });
}

/** Sıradaki (coming) sayılar: sayfası yok, listede linksiz satır. */
function comingEpisodeDocs(): SanityDocumentStub[] {
  return spark[EN].formats.flatMap((e, i) => {
    const t = spark[TR].formats[i];
    return e.comingIssues.map((issue, j) => {
      const number = Number(issue.number.replace(/\D/g, ""));
      const card = [home.en.spark.cards, home.tr.spark.cards].map((list) =>
        list.find((c) => c.number === issue.number && c.status),
      );
      const slug = issue.subject.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return {
        _id: `sparkEpisode-${FORMAT_IDS[i].replace("sparkFormat-", "")}-${String(number).padStart(2, "0")}`,
        _type: "sparkEpisode",
        format: { _type: "reference", _ref: FORMAT_IDS[i] },
        number,
        subject: ls(issue.subject, t.comingIssues[j].subject),
        slug: {
          _type: "localeSlug",
          en: { _type: "slug", current: `${String(number).padStart(2, "0")}-${slug}` },
          tr: { _type: "slug", current: `${String(number).padStart(2, "0")}-${slug}` },
        },
        hook: lt(issue.hook, t.comingIssues[j].hook),
        ...(card[0] && card[1] ? { cardLine: lt(card[0].line, card[1].line) } : {}),
        status: "coming",
      };
    });
  });
}

const storyCard = (e: SparkStoryCard, t: SparkStoryCard) => ({
  _type: "sparkStoryCard",
  mode: e.mode,
  day: e.day,
  state: ls(e.state, t.state),
  caption: ls(e.caption, t.caption),
  title: ls(e.title, t.title),
  ...(e.progress !== undefined ? { progress: e.progress } : {}),
  ...(e.barDay !== undefined ? { barDay: ls(e.barDay, t.barDay ?? "") } : {}),
});

/** Bölüm hikâyesinin alanları (sparkEpisodeStory.ts), EN ve TR paralel. */
function storySet(e: SparkEpisodeStory, t: SparkEpisodeStory) {
  const texts = (en: string[], tr: string[]) => zip(en, tr, (a, b) => lt(a, b));
  return {
    subject: ls(e.subject, t.subject),
    hook: lt(e.hook, t.hook),
    seo: seo(e.seo, t.seo),
    hero: {
      label: ls(e.hero.label, t.hero.label),
      title: lt(e.hero.title, t.hero.title),
      sub: lt(e.hero.sub, t.hero.sub),
      invite: lt(e.hero.invite, t.hero.invite),
      startLabel: ls(e.hero.startLabel, t.hero.startLabel),
      cardDay: e.hero.cardDay,
      cardState: ls(e.hero.cardState, t.hero.cardState),
      ...(e.hero.figure ? { figure: e.hero.figure, figureLabel: ls(e.hero.figureLabel ?? "", t.hero.figureLabel ?? "") } : {}),
    },
    ...(e.dayClock && t.dayClock ? { dayClock: { label: ls(e.dayClock.label, t.dayClock.label), ofLabel: ls(e.dayClock.ofLabel, t.dayClock.ofLabel) } } : {}),
    chapters: zip(e.chapters, t.chapters, (ec, tc) => ({
      _type: "sparkChapter",
      id: ec.id,
      label: ls(ec.label, tc.label),
      title: ls(ec.title, tc.title),
      lead: lt(ec.lead, tc.lead),
      paragraphs: texts(ec.paragraphs, tc.paragraphs),
      card: storyCard(ec.card, tc.card),
      ...(ec.decision && tc.decision
        ? {
            decision: {
              _type: "sparkDecision",
              label: ls(ec.decision.label, tc.decision.label),
              question: lt(ec.decision.question, tc.decision.question),
              options: zip(ec.decision.options, tc.decision.options, (eo, to) => ({
                _type: "sparkDecisionOption",
                key: eo.key,
                text: lt(eo.text, to.text),
                answer: lt(eo.answer, to.answer),
              })),
              didLabel: ls(ec.decision.didLabel, tc.decision.didLabel),
              title: lt(ec.decision.title, tc.decision.title),
              body: texts(ec.decision.body, tc.decision.body),
              note: lt(ec.decision.note, tc.decision.note),
              services: zip(ec.decision.services, tc.decision.services, (es, ts) => ({
                _type: "sparkServiceTag",
                name: ls(es.name, ts.name),
                service: es.service,
              })),
            },
          }
        : {}),
    })),
    ...(e.interlude && t.interlude
      ? {
          interlude: {
            afterChapter: e.interlude.afterChapter,
            text: lt(e.interlude.text, t.interlude.text),
            card: storyCard(e.interlude.card, t.interlude.card),
          },
        }
      : {}),
    lessons: zip(e.lessons, t.lessons, (el, tl) => ({ _type: "sparkLesson", heading: ls(el.heading, tl.heading), body: lt(el.body, tl.body) })),
    ...(e.note && t.note ? { note: { label: ls(e.note.label, t.note.label), paragraphs: texts(e.note.paragraphs, t.note.paragraphs) } } : {}),
    ...(e.lastDay && t.lastDay ? { lastDay: { label: ls(e.lastDay.label, t.lastDay.label), text: lt(e.lastDay.text, t.lastDay.text) } } : {}),
    finalQuestion: {
      label: ls(e.finalQuestion.label, t.finalQuestion.label),
      title: lt(e.finalQuestion.title, t.finalQuestion.title),
      ...(e.finalQuestion.lead ? { lead: lt(e.finalQuestion.lead, t.finalQuestion.lead ?? "") } : {}),
      ctaLabel: ls(e.finalQuestion.ctaLabel, t.finalQuestion.ctaLabel),
      options: zip(e.finalQuestion.options, t.finalQuestion.options, (eo, to) => ({
        _type: "sparkFinalOption",
        text: lt(eo.text, to.text),
        service: eo.service,
        serviceName: ls(eo.serviceName, to.serviceName),
        heading: ls(eo.heading, to.heading),
        body: lt(eo.body, to.body),
      })),
    },
    ...(e.next && t.next ? { next: { number: e.next.number, name: ls(e.next.name, t.next.name), line: lt(e.next.line, t.next.line) } } : {}),
    sourcesLabel: ls(e.sourcesLabel, t.sourcesLabel),
    sources: zip(e.sources, t.sources, (es, ts) => ({
      _type: "sparkSource",
      n: es.n,
      links: zip(es.links, ts.links, (el, tl) => ({ _type: "sparkSourceLink", label: ls(el.label, tl.label), href: el.href })),
    })),
    correctionLine: lt(e.correctionLine, t.correctionLine),
    closeHeading: ls(e.closeHeading, t.closeHeading),
  };
}

/** Ana sayfa aynasında kartlar yayın tarihine göre sıralı; bölüm numarasıyla bulunur. */
/**
 * Ana sayfa kartlarının ortak link etiketi: aynadaki kartların çoğunun
 * kullandığı etiket. Bir bölüm kendi etiketini taşıyabilir
 * (sparkEpisode.cardLinkLabel, ör. PSD3 raporunda "Read the report").
 */
function sharedLinkLabel(h: typeof home.en) {
  const labels = h.spark.cards.flatMap((c) => (c.linkLabel ? [c.linkLabel] : []));
  return labels.sort((a, b) => labels.filter((l) => l === b).length - labels.filter((l) => l === a).length)[0] ?? "";
}

/**
 * Ana sayfa aynası sadece en yeni üç kartı tutar; kartı düşmüş bölümün
 * cardLine'ına dokunulmaz (Sanity'deki değer kalır).
 */
function cardLineSet(number: string, format: string, formatTr: string) {
  const en = home.en.spark.cards.find((c) => c.number === number && !c.status && c.format === format);
  const tr = home.tr.spark.cards.find((c) => c.number === number && !c.status && c.format === formatTr);
  return en && tr ? { cardLine: lt(en.line, tr.line) } : {};
}

function boPatch() {
  return {
    id: "sparkEpisode-01-bo",
    set: {
      ...storySet(sparkEpisodes.en["01-bo"], sparkEpisodes.tr["01-bo"]),
      publishedAt: LAUNCH_DATE,
      lastCheckedAt: LAUNCH_DATE,
      ...cardLineSet("Nº 01", "The Last Day", "Son Gün"),
    },
  };
}

const sources = (en: SparkSourceLink[], tr: SparkSourceLink[]) =>
  zip(en, tr, (el, tl) => ({ _type: "sparkBlockSource", label: ls(el.label, tl.label), href: el.href }));
const options = (en: SparkChoiceOption[], tr: SparkChoiceOption[]) =>
  zip(en, tr, (eo, to) => ({ _type: "sparkChoiceOption", key: eo.key, text: lt(eo.text, to.text) }));
const texts = (en: string[], tr: string[]) => zip(en, tr, (a, b) => lt(a, b));

/** Karar blokları şablonunun alanları (sparkEpisodeDecisions.ts), EN ve TR paralel. */
function decisionSet(e: SparkDecisionEpisode, t: SparkDecisionEpisode) {
  const { poll: ep } = e.twist;
  const { poll: tp } = t.twist;
  const pollText = (k: Exclude<keyof typeof ep, "question" | "options" | "freeKey" | "sourceHref">) => ls(ep[k], tp[k]);
  return {
    layout: "decisions",
    subject: ls(e.subject, t.subject),
    hook: lt(e.hook, t.hook),
    seo: seo(e.seo, t.seo),
    opening: {
      label: ls(e.opening.label, t.opening.label),
      meta: ls(e.opening.meta, t.opening.meta),
      figure: e.opening.figure,
      figureLabel: ls(e.opening.figureLabel, t.opening.figureLabel),
    },
    ruler: {
      ticks: zip(e.ruler.ticks, t.ruler.ticks, (et, tt) => ({
        _type: "sparkRulerTick",
        date: et.date,
        label: ls(et.label, tt.label),
        caption: ls(et.caption, tt.caption),
      })),
      after: lt(e.ruler.after, t.ruler.after),
    },
    standfirst: lt(e.standfirst, t.standfirst),
    provenance: ls(e.provenance, t.provenance),
    clock: { rangeLabel: ls(e.clock.rangeLabel, t.clock.rangeLabel), start: e.clock.start, end: e.clock.end },
    intro: lt(e.intro, t.intro),
    labels: Object.fromEntries(
      (Object.keys(e.labels) as (keyof typeof e.labels)[]).map((k) => [k, ls(e.labels[k], t.labels[k])]),
    ),
    decisions: zip(e.decisions, t.decisions, (ed, td) => ({
      _type: "sparkChoiceDecision",
      date: ed.date,
      when: ls(ed.when, td.when),
      label: ls(ed.label, td.label),
      title: ls(ed.title, td.title),
      paragraphs: texts(ed.paragraphs, td.paragraphs),
      options: options(ed.options, td.options),
      record: ed.record,
      reveal: texts(ed.reveal, td.reveal),
      sources: sources(ed.sources, td.sources),
    })),
    records: zip(e.records, t.records, (er, tr) => ({
      _type: "sparkRecordBlock",
      date: er.date,
      when: ls(er.when, tr.when),
      label: ls(er.label, tr.label),
      paragraphs: texts(er.paragraphs, tr.paragraphs),
      sources: sources(er.sources, tr.sources),
    })),
    twist: {
      date: e.twist.date,
      when: ls(e.twist.when, t.twist.when),
      label: ls(e.twist.label, t.twist.label),
      paragraphs: texts(e.twist.paragraphs, t.twist.paragraphs),
      question: lt(ep.question, tp.question),
      options: options(ep.options, tp.options),
      freeKey: ep.freeKey,
      freeLabel: pollText("freeLabel"),
      freePlaceholder: pollText("freePlaceholder"),
      counterTemplate: pollText("counterTemplate"),
      emailLabel: pollText("emailLabel"),
      submitLabel: pollText("submitLabel"),
      sendingLabel: pollText("sendingLabel"),
      privacyLine: pollText("privacyLine"),
      thanks: pollText("thanks"),
      tooLong: pollText("tooLong"),
      emptyText: pollText("emptyText"),
      error: pollText("error"),
      sourceLabel: pollText("sourceLabel"),
      sourceHref: ep.sourceHref,
    },
    view: {
      date: e.view.date,
      when: ls(e.view.when, t.view.when),
      label: ls(e.view.label, t.view.label),
      paragraphs: texts(e.view.paragraphs, t.view.paragraphs),
    },
    service: {
      label: ls(e.service.label, t.service.label),
      heading: ls(e.service.heading, t.service.heading),
      body: lt(e.service.body, t.service.body),
      ctaLabel: ls(e.service.ctaLabel, t.service.ctaLabel),
      service: e.service.service,
    },
  };
}

/** Nº 02 Nuri. Belge v2'den beri `coming` olarak duruyordu; aynı belge dolduruluyor. */
function nuriPatch() {
  const status = publishNuri
    ? { status: "published" }
    : previewNuri
      ? { status: "coming", previewLive: true }
      : {};
  return {
    id: "sparkEpisode-the-last-day-02",
    set: {
      ...decisionSet(nuri.en, nuri.tr),
      ...status,
      number: 2,
      slug: { _type: "localeSlug", en: { _type: "slug", current: "02-nuri" }, tr: { _type: "slug", current: "02-nuri" } },
      city: "Berlin",
      country: "Germany",
      launchDate: "2015-10-01",
      launchPrecision: "month",
      closureDate: "2022-12-18",
      durationLabel: ls("7 years", "7 yıl"),
      publishedAt: NURI_PUBLISHED,
      lastCheckedAt: "2026-09-28",
      ...cardLineSet("Nº 02", "The Last Day", "Son Gün"),
    },
    unset: publishNuri ? ["previewLive"] : [],
  };
}

/** Nº 03 Fidor. Belge yoksa önizleme durumunda oluşturulur: draft + previewLive. */
const FIDOR_ID = "sparkEpisode-the-last-day-03";

function fidorStub(): SanityDocumentStub & { _id: string } {
  return {
    _id: FIDOR_ID,
    _type: "sparkEpisode",
    format: { _type: "reference", _ref: FORMAT_IDS[0] },
    number: 3,
    layout: "story",
    status: "draft",
    previewLive: true,
  };
}

function fidorPatch() {
  return {
    id: FIDOR_ID,
    set: {
      ...storySet(fidor.en, fidor.tr),
      ...(publishFidor ? { status: "published" } : {}),
      number: 3,
      layout: "story",
      slug: { _type: "localeSlug", en: { _type: "slug", current: "03-fidor" }, tr: { _type: "slug", current: "03-fidor" } },
      city: "Munich",
      country: "Germany",
      launchDate: "2016-07-28",
      launchPrecision: "day",
      closureDate: "2023-02-16",
      publishedAt: FIDOR_PUBLISHED,
    },
    unset: publishFidor ? ["previewLive"] : [],
  };
}

/** Nº 04 Yolt. Belge yoksa önizleme durumunda oluşturulur: draft + previewLive. */
const YOLT_ID = "sparkEpisode-the-last-day-04";

function yoltStub(): SanityDocumentStub & { _id: string } {
  return {
    _id: YOLT_ID,
    _type: "sparkEpisode",
    format: { _type: "reference", _ref: FORMAT_IDS[0] },
    number: 4,
    layout: "story",
    status: "draft",
    previewLive: true,
  };
}

function yoltPatch() {
  return {
    id: YOLT_ID,
    set: {
      ...storySet(yolt.en, yolt.tr),
      ...(publishYolt ? { status: "published" } : {}),
      number: 4,
      layout: "story",
      slug: { _type: "localeSlug", en: { _type: "slug", current: "04-yolt" }, tr: { _type: "slug", current: "04-yolt" } },
      city: "London",
      country: "United Kingdom",
      launchDate: "2017-06-01",
      launchPrecision: "day",
      closureDate: "2021-09-08",
      publishedAt: YOLT_PUBLISHED,
    },
    unset: publishYolt ? ["previewLive"] : [],
  };
}

/** Nº 05 Xinja (2026-10-27'ye kadar Nº 07; belge kimliği eski numarayla kaldı). Belge yoksa önizleme durumunda oluşturulur: draft + previewLive. */
const XINJA_ID = "sparkEpisode-the-last-day-07";

function xinjaStub(): SanityDocumentStub & { _id: string } {
  return {
    _id: XINJA_ID,
    _type: "sparkEpisode",
    format: { _type: "reference", _ref: FORMAT_IDS[0] },
    number: 5,
    layout: "story",
    status: "draft",
    previewLive: true,
  };
}

function xinjaPatch() {
  return {
    id: XINJA_ID,
    set: {
      ...storySet(xinja.en, xinja.tr),
      ...(publishXinja ? { status: "published" } : {}),
      number: 5,
      layout: "story",
      slug: { _type: "localeSlug", en: { _type: "slug", current: "05-xinja" }, tr: { _type: "slug", current: "05-xinja" } },
      city: "Sydney",
      country: "Australia",
      launchDate: "2019-09-09",
      launchPrecision: "day",
      closureDate: "2020-12-16",
      publishedAt: XINJA_PUBLISHED,
    },
    unset: publishXinja ? ["previewLive"] : [],
  };
}

/**
 * Sektör raporları Nº 01 Bauspar: ayrı belge, oluşturulurken draft + previewLive.
 * Durum sadece --publish-bauspar ile yazılır: sonraki bir seed yayındaki raporu geri çekmez.
 * v2'den kalan `coming` belgesine dokunulmuyor: canlıdaki "In preparation"
 * satırı yayına kadar aynen kalıyor (staging'de aynı numaralı yayındaki
 * sayı onu listede gizler). --publish-bauspar onu siler.
 */
const BAUSPAR_ID = "sparkEpisode-sector-reports-bauspar";
/** v2'den kalan "Nº 01 In preparation" belgesi: canlı format sayfasındaki sırada satırı. Yayında silinir. */
const BAUSPAR_COMING_ID = "sparkEpisode-sector-reports-01";

/** Raporun gövdesi: sayı, konu, kanca ve SEO belgenin kendi alanlarında, gerisi dil başına JSON. */
function reportBodyJson(report: SparkReport | SparkDoraReport | SparkPsd3Report | SparkKycReport | SparkSmeReport | SparkKatilimReport | SparkRetailReport | SparkUkReport) {
  const own = ["number", "subject", "hook", "seo", "cardLinkLabel"];
  return JSON.stringify(Object.fromEntries(Object.entries(report).filter(([key]) => !own.includes(key))));
}

function bausparPatch() {
  const e = bauspar.en;
  const t = bauspar.tr;
  return {
    id: BAUSPAR_ID,
    set: {
      layout: "report",
      number: e.number,
      subject: ls(e.subject, t.subject),
      hook: lt(e.hook, t.hook),
      seo: seo(e.seo, t.seo),
      reportBody: { en: reportBodyJson(e), tr: reportBodyJson(t) },
      ...(publishBauspar ? { status: "published" } : {}),
      slug: { _type: "localeSlug", en: { _type: "slug", current: "bauspar" }, tr: { _type: "slug", current: "bauspar" } },
      publishedAt: BAUSPAR_PUBLISHED,
      lastCheckedAt: BAUSPAR_PUBLISHED,
      ...cardLineSet("Nº 01", "Sector report", "Sektör raporu"),
    },
    unset: publishBauspar ? ["previewLive"] : [],
  };
}

/**
 * Sektör raporları Nº 02 DORA (layout "dora"): Bauspar gibi ayrı belge,
 * gövde reportBody'de dil başına JSON. Oluşturulurken draft + previewLive;
 * durum sadece --publish-dora ile yazılır.
 */
const DORA_ID = "sparkEpisode-sector-reports-dora";

function doraStub(): SanityDocumentStub & { _id: string } {
  return {
    _id: DORA_ID,
    _type: "sparkEpisode",
    format: { _type: "reference", _ref: FORMAT_IDS[1] },
    number: 2,
    layout: "dora",
    status: "draft",
    previewLive: true,
  };
}

function doraPatch() {
  const e = dora.en;
  const t = dora.tr;
  return {
    id: DORA_ID,
    set: {
      layout: "dora",
      number: e.number,
      subject: ls(e.subject, t.subject),
      hook: lt(e.hook, t.hook),
      seo: seo(e.seo, t.seo),
      reportBody: { en: reportBodyJson(e), tr: reportBodyJson(t) },
      ...(publishDora ? { status: "published" } : {}),
      slug: { _type: "localeSlug", en: { _type: "slug", current: "dora" }, tr: { _type: "slug", current: "dora" } },
      publishedAt: DORA_PUBLISHED,
      lastCheckedAt: DORA_PUBLISHED,
      ...cardLineSet("Nº 02", "Sector report", "Sektör raporu"),
    },
    unset: publishDora ? ["previewLive"] : [],
  };
}
/**
 * Sektör raporları Nº 03 PSD3, PSR ve FiDA (layout "psd3"): DORA gibi ayrı
 * belge, gövde reportBody'de dil başına JSON. Oluşturulurken draft +
 * previewLive; durum sadece --publish-psd3-fida ile yazılır.
 */
const PSD3_ID = "sparkEpisode-sector-reports-psd3-fida";

function psd3Stub(): SanityDocumentStub & { _id: string } {
  return {
    _id: PSD3_ID,
    _type: "sparkEpisode",
    format: { _type: "reference", _ref: FORMAT_IDS[1] },
    number: 3,
    layout: "psd3",
    status: "draft",
    previewLive: true,
  };
}

function psd3Patch() {
  const e = psd3.en;
  const t = psd3.tr;
  return {
    id: PSD3_ID,
    set: {
      layout: "psd3",
      number: e.number,
      subject: ls(e.subject, t.subject),
      hook: lt(e.hook, t.hook),
      seo: seo(e.seo, t.seo),
      cardLinkLabel: ls(e.cardLinkLabel, t.cardLinkLabel),
      reportBody: { en: reportBodyJson(e), tr: reportBodyJson(t) },
      ...(publishPsd3 ? { status: "published" } : {}),
      slug: { _type: "localeSlug", en: { _type: "slug", current: "psd3-fida" }, tr: { _type: "slug", current: "psd3-fida" } },
      publishedAt: PSD3_PUBLISHED,
      lastCheckedAt: PSD3_PUBLISHED,
      ...cardLineSet("Nº 03", "Sector report", "Sektör raporu"),
    },
    unset: publishPsd3 ? ["previewLive"] : [],
  };
}

/**
 * Sektör raporları Nº 04 KYC ve KYB (layout "kyc"): PSD3 gibi ayrı belge,
 * gövde reportBody'de dil başına JSON. Oluşturulurken draft + previewLive;
 * durum sadece --publish-kyc-kyb ile yazılır.
 */
const KYC_ID = "sparkEpisode-sector-reports-kyc-kyb";

function kycStub(): SanityDocumentStub & { _id: string } {
  return {
    _id: KYC_ID,
    _type: "sparkEpisode",
    format: { _type: "reference", _ref: FORMAT_IDS[1] },
    number: 4,
    layout: "kyc",
    status: "draft",
    previewLive: true,
  };
}

function kycPatch() {
  const e = kyc.en;
  const t = kyc.tr;
  return {
    id: KYC_ID,
    set: {
      layout: "kyc",
      number: e.number,
      subject: ls(e.subject, t.subject),
      hook: lt(e.hook, t.hook),
      seo: seo(e.seo, t.seo),
      cardLinkLabel: ls(e.cardLinkLabel, t.cardLinkLabel),
      reportBody: { en: reportBodyJson(e), tr: reportBodyJson(t) },
      ...(publishKyc ? { status: "published" } : {}),
      slug: { _type: "localeSlug", en: { _type: "slug", current: "kyc-kyb" }, tr: { _type: "slug", current: "kyc-kyb" } },
      publishedAt: KYC_PUBLISHED,
      lastCheckedAt: KYC_PUBLISHED,
      ...cardLineSet("Nº 04", "Sector report", "Sektör raporu"),
    },
    unset: publishKyc ? ["previewLive"] : [],
  };
}

/**
 * Sektör raporları Nº 05 Almanya KOBİ bankacılığı (layout "sme"): PSD3 gibi
 * ayrı belge, gövde reportBody'de dil başına JSON. Oluşturulurken draft +
 * previewLive + gated; durum sadece --publish-de-sme ile yazılır.
 */
const SME_ID = "sparkEpisode-sector-reports-de-sme";

function smeStub(): SanityDocumentStub & { _id: string } {
  return {
    _id: SME_ID,
    _type: "sparkEpisode",
    format: { _type: "reference", _ref: FORMAT_IDS[1] },
    number: 5,
    layout: "sme",
    status: "draft",
    previewLive: true,
    gated: true,
  };
}

function smePatch() {
  const e = sme.en;
  const t = sme.tr;
  return {
    id: SME_ID,
    set: {
      layout: "sme",
      number: e.number,
      subject: ls(e.subject, t.subject),
      hook: lt(e.hook, t.hook),
      seo: seo(e.seo, t.seo),
      cardLinkLabel: ls(e.cardLinkLabel, t.cardLinkLabel),
      reportBody: { en: reportBodyJson(e), tr: reportBodyJson(t) },
      ...(publishSme ? { status: "published" } : {}),
      // Tek slug iki dilde (diğer raporlar gibi): NEXT_LOCALE çerezi EN adresini /tr'ye yönlendirince de bulunsun.
      slug: { _type: "localeSlug", en: { _type: "slug", current: "de-sme" }, tr: { _type: "slug", current: "de-sme" } },
      publishedAt: SME_PUBLISHED,
      lastCheckedAt: SME_PUBLISHED,
      ...cardLineSet("Nº 05", "Sector report", "Sektör raporu"),
    },
    unset: publishSme ? ["previewLive"] : [],
  };
}

/**
 * Sektör raporları Nº 09 İngiltere KOBİ bankacılığı (layout "uksme"): Nº 05
 * gibi ayrı belge, gövde reportBody'de dil başına JSON. Oluşturulurken draft
 * + previewLive + gated; durum sadece --publish-uk-sme ile yazılır.
 */
const UK_ID = "sparkEpisode-sector-reports-uk-sme";

function ukStub(): SanityDocumentStub & { _id: string } {
  return {
    _id: UK_ID,
    _type: "sparkEpisode",
    format: { _type: "reference", _ref: FORMAT_IDS[1] },
    number: 9,
    layout: "uksme",
    status: "draft",
    previewLive: true,
    gated: true,
  };
}

function ukPatch() {
  const e = uk.en;
  const t = uk.tr;
  return {
    id: UK_ID,
    set: {
      layout: "uksme",
      number: e.number,
      subject: ls(e.subject, t.subject),
      hook: lt(e.hook, t.hook),
      seo: seo(e.seo, t.seo),
      cardLinkLabel: ls(e.cardLinkLabel, t.cardLinkLabel),
      reportBody: { en: reportBodyJson(e), tr: reportBodyJson(t) },
      ...(publishUk ? { status: "published" } : {}),
      // Tek slug iki dilde (Nº 05 gibi): NEXT_LOCALE çerezi EN adresini /tr'ye yönlendirince de bulunsun.
      slug: { _type: "localeSlug", en: { _type: "slug", current: "uk-sme" }, tr: { _type: "slug", current: "uk-sme" } },
      publishedAt: UK_PUBLISHED,
      lastCheckedAt: UK_PUBLISHED,
      ...cardLineSet("Nº 09", "Sector report", "Sektör raporu"),
    },
    unset: publishUk ? ["previewLive"] : [],
  };
}

/**
 * Sektör raporları Nº 07 Türkiye katılım bankacılığı haritası (layout
 * "katilim"): PSD3 gibi ayrı belge, gövde reportBody'de dil başına JSON.
 * Oluşturulurken draft + previewLive + gated; durum sadece
 * --publish-katilim-haritasi ile yazılır.
 */
const KATILIM_ID = "sparkEpisode-sector-reports-katilim-haritasi";

function katilimStub(): SanityDocumentStub & { _id: string } {
  return {
    _id: KATILIM_ID,
    _type: "sparkEpisode",
    format: { _type: "reference", _ref: FORMAT_IDS[1] },
    number: 7,
    layout: "katilim",
    status: "draft",
    previewLive: true,
    gated: true,
  };
}

function katilimPatch() {
  const e = katilim.en;
  const t = katilim.tr;
  return {
    id: KATILIM_ID,
    set: {
      layout: "katilim",
      number: e.number,
      subject: ls(e.subject, t.subject),
      hook: lt(e.hook, t.hook),
      seo: seo(e.seo, t.seo),
      cardLinkLabel: ls(e.cardLinkLabel, t.cardLinkLabel),
      reportBody: { en: reportBodyJson(e), tr: reportBodyJson(t) },
      ...(publishKatilim ? { status: "published" } : {}),
      // Tek slug iki dilde (diğer raporlar gibi).
      slug: { _type: "localeSlug", en: { _type: "slug", current: "katilim-haritasi" }, tr: { _type: "slug", current: "katilim-haritasi" } },
      publishedAt: KATILIM_PUBLISHED,
      lastCheckedAt: KATILIM_PUBLISHED,
      ...cardLineSet("Nº 07", "Sector report", "Sektör raporu"),
    },
    unset: publishKatilim ? ["previewLive"] : [],
  };
}

/**
 * Sektör raporları Nº 08 Almanya bireysel bankacılık (layout "retail"):
 * Katılım gibi ayrı belge, gövde reportBody'de dil başına JSON.
 * Oluşturulurken draft + previewLive + gated; durum sadece
 * --publish-almanya-bireysel-bankacilik ile yazılır.
 */
const RETAIL_ID = "sparkEpisode-sector-reports-almanya-bireysel-bankacilik";

function retailStub(): SanityDocumentStub & { _id: string } {
  return {
    _id: RETAIL_ID,
    _type: "sparkEpisode",
    format: { _type: "reference", _ref: FORMAT_IDS[1] },
    number: 8,
    layout: "retail",
    status: "draft",
    previewLive: true,
    gated: true,
  };
}

function retailPatch() {
  const e = retail.en;
  const t = retail.tr;
  return {
    id: RETAIL_ID,
    set: {
      layout: "retail",
      number: e.number,
      subject: ls(e.subject, t.subject),
      hook: lt(e.hook, t.hook),
      seo: seo(e.seo, t.seo),
      cardLinkLabel: ls(e.cardLinkLabel, t.cardLinkLabel),
      reportBody: { en: reportBodyJson(e), tr: reportBodyJson(t) },
      ...(publishRetail ? { status: "published" } : {}),
      // Tek slug iki dilde (diğer raporlar gibi).
      slug: { _type: "localeSlug", en: { _type: "slug", current: "almanya-bireysel-bankacilik" }, tr: { _type: "slug", current: "almanya-bireysel-bankacilik" } },
      publishedAt: RETAIL_PUBLISHED,
      lastCheckedAt: RETAIL_PUBLISHED,
      ...cardLineSet("Nº 08", "Sector report", "Sektör raporu"),
    },
    unset: publishRetail ? ["previewLive"] : [],
  };
}

// Sektör raporları formatı Bauspar ile canlı oluyor (preparing yerine live, açma linki); --only=bauspar bunu da yazar.

// Legal: src/content/legal/*.ts → legalBlock* (yalnızca Privacy ve Cookies,
// fspark9-legal-update-v2). Imprint ve Terms metnine dokunulmuyor.
function toLegalBlock(en: LegalBlock, tr: LegalBlock) {
  const _key = key();
  const text = (b: LegalBlock) => ("text" in b ? b.text : "");
  switch (en.type) {
    case "div":
      return { _key, _type: "legalBlockDiv", text: lt(en.text, text(tr)) };
    case "h":
      return { _key, _type: "legalBlockHeading", text: ls(en.text, text(tr)) };
    case "sh":
      return { _key, _type: "legalBlockSubheading", text: ls(en.text, text(tr)) };
    case "b":
      return { _key, _type: "legalBlockBold", text: lt(en.text, text(tr)) };
    case "field": {
      const t = tr.type === "field" ? tr : { label: "", lines: [] };
      return {
        _key,
        _type: "legalBlockField",
        ...(en.label ? { label: ls(en.label, t.label ?? "") } : {}),
        lines: { en: en.lines, tr: t.lines },
      };
    }
    case "ul":
      return { _key, _type: "legalBlockList", items: { en: en.items, tr: tr.type === "ul" ? tr.items : [] } };
    case "tbl": {
      const t = tr.type === "tbl" ? tr : { head: [], rows: [] };
      return {
        _key,
        _type: "legalBlockTable",
        head: { en: en.head, tr: t.head },
        rows: {
          en: en.rows.map((cells) => ({ _key: key(), _type: "row", cells })),
          tr: t.rows.map((cells) => ({ _key: key(), _type: "row", cells })),
        },
      };
    }
  }
}

function legalPatches() {
  const pages: [string, LegalPage, LegalPage][] = [
    ["privacy", enPrivacy, trPrivacy],
    ["cookies", enCookies, trCookies],
  ];
  const body = pages.map(([slug, en, tr]) => {
    if (en.blocks.length !== tr.blocks.length) throw new Error(`${slug}: EN/TR block count differs`);
    return {
      id: `legalPage-${slug}`,
      set: {
        hero: {
          _type: "pageHero",
          eyebrow: ls(en.hero.eyebrow, tr.hero.eyebrow),
          title: ls(en.hero.title, tr.hero.title),
          intro: lt(en.hero.intro, tr.hero.intro),
        },
        blocks: en.blocks.map((b, i) => toLegalBlock(b, tr.blocks[i])),
      },
    };
  });
  const seoSets = (["impressum", "privacy", "cookies", "terms"] as const).map((slug) => ({
    id: `legalPage-${slug}`,
    set: {
      "seo.title": ls(legalSeo.en[slug].title, legalSeo.tr[slug].title),
      "seo.description": lt(legalSeo.en[slug].description, legalSeo.tr[slug].description),
    },
  }));
  return [...body, ...seoSets];
}

// ─── Çalıştır ─────────────────────────────────────────────────────

async function uploadLogo() {
  const current = await client.fetch<string | null>(`*[_id == "siteSettings"][0].logo.asset->originalFilename`);
  if (current === "fspark9-icon-512.png") return null;
  if (dry) return "would upload public/assets/brand/fspark9-icon-512.png";
  const asset = await client.assets.upload("image", createReadStream("public/assets/brand/fspark9-icon-512.png"), {
    filename: "fspark9-icon-512.png",
  });
  await client.patch("siteSettings").set({ logo: { _type: "image", alt: "fspark9", asset: { _type: "reference", _ref: asset._id } } }).commit();
  return `uploaded logo ${asset._id}`;
}

/**
 * Yayındaki bir bölümü hiçbir seed geri çekemez: canlıda `published` olan bir
 * belgeye `published` dışı bir durum, previewLive ya da createOrReplace
 * yazılacaksa hiçbir şey yazılmadan durur. Bilerek geri çekmek için
 * --allow-unpublish.
 */
async function guardPublished(
  creates: SanityDocumentStub[],
  patches: { id: string; set: Record<string, unknown> }[],
) {
  if (process.argv.includes("--allow-unpublish")) return;
  const published = new Set(await client.fetch<string[]>(`*[_type == "sparkEpisode" && status == "published"]._id`));
  const problems = [
    ...creates.filter((d) => d._id && published.has(d._id)).map((d) => `${d._id}: createOrReplace`),
    ...patches
      .filter((p) => published.has(p.id))
      .flatMap((p) => [
        ...("status" in p.set && p.set.status !== "published" ? [`${p.id}: status -> ${String(p.set.status)}`] : []),
        ...(p.set.previewLive ? [`${p.id}: previewLive -> true`] : []),
      ]),
  ];
  if (problems.length) {
    throw new Error(`Refusing to unpublish live episodes (pass --allow-unpublish to force):\n  ${problems.join("\n  ")}`);
  }
}

async function main() {
  const sparkPatches = [sparkSectionPatch(), ...formatSets(), boPatch(), nuriPatch(), fidorPatch(), yoltPatch(), xinjaPatch(), bausparPatch(), doraPatch(), psd3Patch(), kycPatch(), smePatch(), katilimPatch(), retailPatch(), ukPatch()];
  const only = onlyFidor || onlyYolt || onlyXinja || onlyBauspar || onlyDora || onlyPsd3 || onlyKyc || onlySme || onlyKatilim || onlyRetail || onlyUk || onlyHomeHero || onlyServicesVideo || onlySparkFilm || onlyNewsletter || onlyBrandVoice;
  const creates = only
    ? []
    : onlySpark
      ? comingEpisodeDocs()
      : [homeDoc(), servicesPageDoc(), ...servicePageDocs(), workPageDoc(), aboutDoc(), ...comingEpisodeDocs()];
  const patches: { id: string; set: Record<string, unknown>; unset?: string[] }[] = only
    ? [
        ...(onlyHomeHero ? [homeHeroPatch()] : []),
        ...(onlyBrandVoice ? brandVoicePatches() : []),
        ...(onlyServicesVideo ? [homeServicesVideoPatch()] : []),
        ...(onlySparkFilm ? [sparkFilmPatch()] : []),
        ...(onlyNewsletter ? [...newsletterPatches(), ...legalPatches().filter((p) => p.id === "legalPage-privacy" && "blocks" in p.set)] : []),
        ...(onlyFidor ? [fidorPatch()] : []),
        ...(onlyYolt ? [yoltPatch()] : []),
        ...(onlyXinja ? [xinjaPatch()] : []),
        ...(onlyBauspar ? [{ ...formatSets()[1], unset: ["preparingLine"] }, bausparPatch()] : []),
        ...(onlyDora ? [doraPatch()] : []),
        ...(onlyPsd3 ? [psd3Patch()] : []),
        ...(onlyKyc ? [kycPatch()] : []),
        ...(onlySme ? [smePatch()] : []),
        ...(onlyKatilim ? [katilimPatch()] : []),
        ...(onlyRetail ? [retailPatch()] : []),
        ...(onlyUk ? [ukPatch()] : []),
      ]
    : onlySpark
    ? sparkPatches
    : [
        { id: "siteSettings", set: siteSettingsPatch(), unset: ["subpageCta", "footer.tagline", "footer.nine", "footer.signature", "footer.nav", "footer.legal"] },
        ...casePatches(),
        ...sparkPatches,
        ...legalPatches(),
      ];

  // Formatlar yoksa önce boş olarak oluşturuluyor, sonra patch'le dolduruluyor.
  const existingFormats = await client.fetch<string[]>(`*[_type == "sparkFormat"]._id`);
  const formatIdsToCreate = (onlyDora || onlyPsd3 || onlyKyc || onlySme || onlyKatilim || onlyRetail || onlyUk || onlyHomeHero || onlyServicesVideo || onlySparkFilm || onlyNewsletter || onlyBrandVoice ? [] : FORMAT_IDS).filter((id) => !existingFormats.includes(id));

  await guardPublished(creates, patches);

  // Tam seed ana sayfayı baştan yazıyor: Studio'dan girilen YouTube kimlikleri korunur.
  const homeCreate = creates.find((d) => d._id === "homePage");
  if (homeCreate) {
    const ids = await client.fetch<{ youtubeIdTr?: string; youtubeIdEn?: string } | null>(
      `*[_type == "homePage" && _id == "homePage"][0].heroVideo{ youtubeIdTr, youtubeIdEn }`,
    );
    Object.assign(homeCreate.heroVideo as Record<string, unknown>, ids ?? {});
    const servicesIds = await client.fetch<{ youtubeIdTr?: string; youtubeIdEn?: string } | null>(
      `*[_type == "homePage" && _id == "homePage"][0].servicesVideo{ youtubeIdTr, youtubeIdEn }`,
    );
    Object.assign(homeCreate.servicesVideo as Record<string, unknown>, servicesIds ?? {});
  }

  if (dry) {
    console.log("createOrReplace:", creates.map((d) => d._id).join(", "));
    console.log("patch:", patches.map((p) => p.id).join(", "));
    console.log("missing formats:", formatIdsToCreate.join(", ") || "none");
    if (!onlySpark && !only) console.log(await uploadLogo());
    return;
  }

  const tx = client.transaction();
  if (onlyHomeHero || onlyServicesVideo || onlySparkFilm || onlyNewsletter) {
    // Sadece tek belge patch'i; bölüm taslakları oluşturulmaz.
  } else if (onlyDora) {
    tx.createIfNotExists(doraStub());
  } else if (onlyPsd3) {
    tx.createIfNotExists(psd3Stub());
  } else if (onlyKyc) {
    tx.createIfNotExists(kycStub());
    tx.createIfNotExists(smeStub());
  } else if (onlySme) {
    tx.createIfNotExists(smeStub());
  } else if (onlyKatilim) {
    tx.createIfNotExists(katilimStub());
  } else if (onlyRetail) {
    tx.createIfNotExists(retailStub());
  } else if (onlyUk) {
    tx.createIfNotExists(ukStub());
  } else {
    tx.createIfNotExists(fidorStub());
    tx.createIfNotExists(yoltStub());
    tx.createIfNotExists(xinjaStub());
    tx.createIfNotExists({ _id: BAUSPAR_ID, _type: "sparkEpisode", format: { _type: "reference", _ref: FORMAT_IDS[1] }, number: 1, status: "draft", previewLive: true });
    tx.createIfNotExists(doraStub());
    tx.createIfNotExists(psd3Stub());
    tx.createIfNotExists(kycStub());
    tx.createIfNotExists(katilimStub());
    tx.createIfNotExists(retailStub());
    tx.createIfNotExists(ukStub());
  }
  for (const id of formatIdsToCreate) {
    tx.createIfNotExists({ _id: id, _type: "sparkFormat" });
  }
  for (const doc of creates) tx.createOrReplace(doc as SanityDocumentStub & { _id: string });
  // Yayında v2'den kalan "sırada" belgesi gider (src/content/spark.ts'teki comingIssues de boşaltılır).
  if (publishBauspar) tx.delete(BAUSPAR_COMING_ID);
  for (const p of patches) {
    tx.patch(p.id, (patch) => {
      let next = patch.set(p.set);
      if (p.unset?.length) next = next.unset(p.unset);
      return next;
    });
  }
  const result = await tx.commit();
  console.log(`committed ${result.results.length} mutations`);
  if (!onlySpark && !only) console.log((await uploadLogo()) ?? "logo already current");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
