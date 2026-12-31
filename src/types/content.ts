/**
 * FSPARK9 · İçerik ve props arayüzleri
 *
 * Bileşenler bu tiplere göre yazılır. Buradaki tipler dil çözümlenmiş
 * haldir (düz string). Sanity'de alanlar { en, tr } olarak duruyor;
 * src/sanity/lib/content.ts yükleyicileri aktif dile indirip bu tipleri
 * döndürüyor. src/content/*.ts aynı tiplerin statik aynası: seed-v3'ün
 * kaynağı ve check:drift'in karşılaştırdığı yer.
 *
 * Spark bölüm hikâyesi (SparkEpisodeStory) Sanity'de tek belge, bölüm
 * ve karar dizileri paylaşılan, alanlar içeride {en, tr} taşıyor.
 */

import type { CSSProperties, KeyboardEvent, ReactNode, RefObject } from "react";
// ─────────────────────────────────────────────
// Ortak
// ─────────────────────────────────────────────

export type Locale = 'en' | 'tr'

export interface SanityImage {
  url: string
  alt: string
  width: number
  height: number
  lqip?: string // blur placeholder
}

// ─────────────────────────────────────────────
// Site geneli
// ─────────────────────────────────────────────

export interface PageHero {
  eyebrow: string
  title: string
  intro: string
}

// dc.html: legalBlocks() — blk.isDiv/isH/isSh/isB/isField/isUl/isTbl.
// 'field' → dc.html'deki t:'f' (tek harf yerine okunabilir isim).
export type LegalBlock =
  | { type: 'div'; text: string }
  | { type: 'h'; text: string }
  | { type: 'sh'; text: string }
  | { type: 'b'; text: string }
  | { type: 'field'; label?: string; lines: string[] }
  | { type: 'ul'; items: string[] }
  | { type: 'tbl'; head: string[]; rows: string[][] }

export interface LegalPage {
  hero: PageHero
  blocks: LegalBlock[]
}


// dc.html: is404 (satır 1030-1039) — SubpageHero YOK. dc.html'in
// kendisinde Header/Footer/mobil bar is404'te de render ediliyor
// (koşulsuz, satır 33/1042/1079); burada bilinçli olarak chrome'suz,
// bağımsız bir sayfa tercih edildi (app/global-not-found.tsx, [locale]
// layout'unu bypass ediyor — bkz. o dosyadaki yorum). "Ana sayfaya dön"
// linkinin href'i her zaman "/" — SubpageHero'daki "Geri" linkiyle aynı
// gerekçeyle veri olarak taşınmıyor, bileşende sabit.
/** 404 metni (v2, board NotFound). Sanity kapsamı dışında (CLAUDE.md). */
export interface NotFoundPage {
  seoTitle: string
  label: string
  heading: string
  /** Global 404'te ikinci dilin satırı; locale 404'ünde yok. */
  secondLine?: { text: string; lang: string }
  links: { label: string; href: string; lang?: string }[]
}

// dc.html: page.hasLinks (satır 1005-1016) — sadece label + href, ok
// (→) veriden gelmiyor, statik. Genel Link tipiyle birebir örtüştüğü
// için ayrı bir kart tipi gerekmedi.
/** /thank-you (v2, board ThankYou). Sanity kapsamı dışında (CLAUDE.md). */
export interface ThankYouPage {
  seo: PageSeoCopy
  label: string
  heading: string
  paragraphs: string[]
  links: { label: string; sublabel: string; href: NavHref }[]
}

// Revizyon v2 (bkz. Spark section revision brief v2): lastDayFormat/
// lastDayEpisode → sparkFormat/sparkEpisode. Format 02 kasıtlı olarak
// bir doküman DEĞİL — mevcut sabit "coming soon" karosu aynen kalıyor,
// bu yüzden burada sadece format 01 (ve gelecekte eklenecek gerçek
// formatlar) için tipler var.

// Bir bölümün hem hub envanter satırında hem liste sayfasında
// kullanılan özeti — gün sayısı burada TUTULMUYOR, DayMeasure
// bileşeni launchDate/closureDate'ten hesaplıyor (bkz.
// components/spark/day/dayMath.ts).
export interface SparkEpisodeSummary {
  number: number
  subject: string
  country: string
  launchDate: string | null
  closureDate: string | null
  publishedAt: string | null
  hook: string
  /** Gün sayısı yerine gösterilen süre ("7 years"); boşsa gün sayısı hesaplanır. */
  durationLabel: string | null
  formatSlug: string
  episodeSlug: string
}

// ─────────────────────────────────────────────
// Spark · The Last Day liste sayfası (/spark/the-last-day)
// ─────────────────────────────────────────────

// Kullanıcı geri bildirimi sonrası kasıtlı olarak dar: kısa bir hero
// (purpose line) + bölüm listesi. howItWorks/corrections/closingLine
// YOK. Gün mekaniği kelime dağarcığı (singular/plural/notEstablished)
// burada, DayMeasure bileşenine geçiliyor.
export interface SparkFormatPage {
  episodes: SparkEpisodeSummary[]
  // Bu format'ın DİĞER locale'deki slug'ı (ör. TR'de "son-gun" iken EN
  // karşılığı "the-last-day") — LocaleSwitcher'ın dil değiştirirken
  // doğru URL'i kurabilmesi için (bkz. SparkAltSlugContext.tsx).
  altFormatSlug: string | null
}

// ─────────────────────────────────────────────
// Spark · Bölüm sayfası (/spark/the-last-day/01-bo)
// ─────────────────────────────────────────────

// Son Gün v3 (2026-09-26, prototip _design/v2/boards/son-gun-01-bo-v3.html):
// bölüm bir hikâye. Bölümler (chapter) sırayla akar, her biri yandaki
// kartın durumunu taşır; ilk dördünde bir karar anı var. Hiçbir şey
// tarayıcıda saklanmaz, puanlanmaz, gönderilmez.

/** Yandaki kartın hali: taslak (kesikli), canlı (Flare), arka yüz, kapalı (Rule). */
export type SparkCardMode = 'draft' | 'live' | 'flipped' | 'closed'

export interface SparkStoryCard {
  mode: SparkCardMode
  /** Kartın büyük rakamı ("000", "037"); lansmandan önce "?". */
  day: string
  /** Kartın mono satırı ("27 November 2019"). */
  state: string
  /** Kartın altındaki küçük yazı (geniş ekranda). */
  caption: string
  /** Dar ekrandaki ince şeridin başlığı. */
  title: string
  /** Gün saatli bölümlerde (dayClock) çubuğun doluluğu, yüzde. */
  progress?: number
  /** Şeritteki gün yazısı; boşsa dayTemplate ("Day 830"). */
  barDay?: string
}

export interface SparkServiceTag {
  name: string
  service: ServiceSlug
}

export interface SparkDecisionOption {
  /** "A", "B", "C" */
  key: string
  text: string
  answer: string
}

export interface SparkDecision {
  label: string
  question: string
  options: SparkDecisionOption[]
  didLabel: string
  title: string
  /** Paragraflar; "[n]" kaynak dipnotu olur. */
  body: string[]
  note: string
  services: SparkServiceTag[]
}

export interface SparkChapter {
  /** Sayfa içi çapa ("ch1"). */
  id: string
  label: string
  title: string
  lead: string
  /** Paragraflar; "[n]" kaynak dipnotu olur. */
  paragraphs: string[]
  card: SparkStoryCard
  decision?: SparkDecision
}

export interface SparkFinalOption {
  text: string
  service: ServiceSlug
  serviceName: string
  heading: string
  body: string
}

export interface SparkSourceLink {
  label: string
  href: string
}

export interface SparkStorySource {
  n: number
  /** Birden fazla link varsa etiketlerdeki sourceJoiner ile birleşir. */
  links: SparkSourceLink[]
}

export interface SparkEpisodeStory {
  number: number
  subject: string
  /** Format sayfasındaki satırın tek cümlesi. */
  hook: string
  seo: PageSeoCopy
  hero: {
    label: string
    title: string
    sub: string
    invite: string
    startLabel: string
    cardDay: string
    cardState: string
    /** Varsa kartın yerine çerçeve rakam ("2394", Fidor). */
    figure?: string
    figureLabel?: string
  }
  /**
   * Varsa yandaki kartın yerine nötr gün saati (Nº 03 Fidor): gün, çubuk
   * (durağın progress'i), "of 2394". Kart sadece Bó'nun hikâyesine ait.
   */
  dayClock?: { label: string; ofLabel: string }
  chapters: SparkChapter[]
  interlude?: {
    /** Bu id'li bölümden sonra gelir. */
    afterChapter: string
    text: string
    card: SparkStoryCard
  }
  lessons: { heading: string; body: string }[]
  /** Derslerden sonra fspark9 notu (Nuri'nin görüş bloğu gibi). */
  note?: { label: string; paragraphs: string[] }
  /** Son gün satırı, büyük yazı (ara bölüm tipografisi). */
  lastDay?: { label: string; text: string }
  finalQuestion: { label: string; title: string; lead?: string; ctaLabel: string; options: SparkFinalOption[] }
  next?: { number: string; name: string; line: string }
  sourcesLabel: string
  sources: SparkStorySource[]
  correctionLine: string
  /** NextStep başlığı bu sayfada. */
  closeHeading: string
}

// Son Gün Nº 02 (Nuri, prototip _design/v2/boards/son-gun-02-nuri-v2.html):
// hikâye yerine karar blokları. Açılış, cetvel, standfirst, yapışkan saat,
// beş karar (seç, gerçekte ne oldu), kayıt blokları, okur sorusu, görüş,
// hizmet. Seçimler sadece bileşen state'inde; okur cevabı e-postayla gelir
// (tarayıcıdan Web3Forms), hiçbir şey saklanmaz.

/** Cetveldeki bir iz. Etiketi olmayan iz soluk, yazısız. */
export interface SparkRulerTick {
  /** "YYYY-MM-DD" */
  date: string
  /** Mono tarih ("Jan 2018"); boşsa iz etiketsiz. */
  label: string
  /** Altındaki satır ("The cards stop"). */
  caption: string
}

export interface SparkChoiceOption {
  /** "A", "B", "C", "D" */
  key: string
  text: string
}

/** Saatin izlediği bir blok: tarihi (ilerleme) ve saatte görünen yazısı. */
export interface SparkClockStop {
  /** "YYYY-MM-DD" */
  date: string
  when: string
}

export interface SparkRecordBlock extends SparkClockStop {
  /** Üst satırın solu ("The countdown"). */
  label: string
  paragraphs: string[]
  sources: SparkSourceLink[]
}

export interface SparkChoiceDecision extends SparkRecordBlock {
  /** Karar başlığı (Epilogue 800). */
  title: string
  options: SparkChoiceOption[]
  /** Kayıttaki seçim ("B"). */
  record: string
  /** "What really happened" paragrafları. */
  reveal: string[]
}

export interface SparkReaderPoll {
  question: string
  options: SparkChoiceOption[]
  /** Serbest metni açan seçenek ("D"). */
  freeKey: string
  freeLabel: string
  freePlaceholder: string
  /** "{n} / 250 words" */
  counterTemplate: string
  emailLabel: string
  submitLabel: string
  sendingLabel: string
  privacyLine: string
  thanks: string
  tooLong: string
  emptyText: string
  error: string
  sourceLabel: string
  sourceHref: string
}

export interface SparkDecisionEpisode {
  number: number
  subject: string
  hook: string
  seo: PageSeoCopy
  opening: {
    label: string
    meta: string
    figure: string
    figureLabel: string
  }
  ruler: {
    ticks: SparkRulerTick[]
    /** Çizginin altındaki mono not ("Nine months later · ..."). */
    after: string
  }
  standfirst: string
  provenance: string
  clock: {
    /** Başlangıç yazısı ve geniş ekranda çubuğun altı ("2015 to 2023"). */
    rangeLabel: string
    /** İlerleme çubuğunun başı ve sonu, "YYYY-MM-DD". */
    start: string
    end: string
  }
  intro: string
  labels: {
    ask: string
    skip: string
    match: string
    noMatch: string
    revealLabel: string
    sourcesLabel: string
  }
  decisions: SparkChoiceDecision[]
  records: SparkRecordBlock[]
  twist: SparkRecordBlock & { poll: SparkReaderPoll }
  view: SparkClockStop & { label: string; paragraphs: string[] }
  service: {
    label: string
    heading: string
    body: string
    ctaLabel: string
    service: ServiceSlug
  }
}

// Sektör raporu (Spark Nº 01 Bauspar, prototip
// Spark/sector reports/fspark9-sektor-raporu-bauspar.html): bir sayfalık
// rapor. Metindeki "[n]" kaynak listesindeki n'inci kaynağa dipnot olur.
// Sanity'de `reportBody` iki dilli JSON olarak durur; sayı, konu, kanca ve
// SEO belgenin kendi alanlarından gelir.

export type ReportSectionId =
  | 'kisa'
  | 'kullanici'
  | 'pazar'
  | 'model'
  | 'tuketici'
  | 'oyuncular'
  | 'kullanim'
  | 'iki-ulke'
  | 'dersler'
  | 'oneriler'
  | 'gorus'
  | 'kaynaklar'

export interface ReportHead {
  /** "01"; kaynaklarda boş. */
  index: string
  label: string
  title: string
  lede?: string
}

export interface ReportFigure {
  value: string
  label: string
}

/** Açılışta sayarak gelen rakam. `template` içinde "{n}" sayının yeri ("{n} mn"). */
export interface ReportCountFigure extends ReportFigure {
  to: number
  decimals: number
  template: string
}

export interface ReportCard {
  tag: string
  first: string
  body: string
}

export interface ReportRow {
  key: string
  text: string
}

export interface ReportPreset {
  key: 'early' | 'late'
  name: string
  down: number
  month: number
  usesInterest: boolean
}

/** Simülatörün dile bağlı cümleleri. {x} tutar, {n} plan ayı, {t} teslim ayı, {d} fark ay, {l} kredi. */
export interface ReportSimTexts {
  monthValue: string
  hint: string
  yesPositive: string
  yesNegative: string
  no: string
  poolFee: string
  ownSaved: string
  ownLoan: string
  ownNet: string
  rentValue: string
  difference: string
  waiting: string
  home: string
  lastInstalment: string
  signing: string
  custom: string
  /** "{x}" bölüm 2'deki sabit satır: "Ev 200.000 €, taksit ayda 1.000 €". */
  constants: string
}

export interface ReportSource {
  label: string
  href?: string
}

export interface SparkReport {
  number: number
  subject: string
  hook: string
  seo: PageSeoCopy
  nav: { id: ReportSectionId; label: string }[]
  hero: {
    meta: string[]
    bigNo: string
    titleLead: string
    titleCut: string
    sub: string
    left: { label: string; figures: ReportCountFigure[] }
    right: { label: string; figures: ReportCountFigure[] }
    simulatorLabel: string
    proposalsLabel: string
  }
  short: { head: ReportHead; cards: ReportCard[]; view: { tag: string; first: string; linkLabel: string } }
  simulator: {
    head: ReportHead
    storyLabel: string
    /** Sabitler ve varsayımlar, iki dilde aynı. */
    values: { price: number; monthly: number; feePct: number; bankRate: number; depositRate: number; rent: number }
    presets: ReportPreset[]
    interestLabel: string
    yes: string
    no: string
    downLabel: string
    monthLabel: string
    feeLabel: string
    moreLabel: string
    bankRateLabel: string
    depositRateLabel: string
    rentLabel: string
    note: string
    stories: ReportCard[]
    math: ReportCard
    texts: ReportSimTexts
  }
  market: {
    head: ReportHead
    figures: ReportFigure[]
    metrics: { key: 'contracts' | 'sum'; label: string; valueTemplate: string; decimals: number; title: string }[]
    years: string[]
    contracts: number[]
    sum: number[]
    caption: string
    rows: ReportRow[]
  }
  model: {
    head: ReportHead
    stepLabel: string
    steps: { title: string; body: string }[]
    order: { heading: string; items: ReportRow[] }
    earns: { heading: string; items: ReportRow[] }
    risks: ReportCard[]
  }
  consumers: { head: ReportHead; figures: ReportFigure[] }
  players: {
    head: ReportHead
    share: { label: string; basis: number }[]
    legend: string
    channelLabel: string
    noteLabel: string
    items: { name: string; group: string; channel: string; note: string }[]
  }
  uses: {
    head: ReportHead
    renovation: {
      tag: string
      first: string
      meter: { label: string; value: string; width: number; target?: boolean }[]
      paragraphs: string[]
    }
    vehicles: { tag: string; first: string; figures: ReportFigure[]; paragraphs: string[] }
  }
  compare: {
    head: ReportHead
    measureLabel: string
    columns: string[]
    rows: { measure: string; cells: string[] }[]
    note: string
  }
  lessons: { head: ReportHead; groups: { heading: string; items: { title: string; body: string }[] }[] }
  proposals: {
    head: ReportHead
    items: { tag: string; first: string; body: string; details: ReportRow[] }[]
    bridge: { tag: string; first: string; points: string[] }
  }
  view: { head: ReportHead; paragraphs: string[]; expert: { tag: string; quote: string; body: string; signature: string; initials: string } }
  close: { label: string; title: string; body: string; bookLabel: string; backLabel: string }
  sources: { head: ReportHead; items: ReportSource[]; note: string }
}

/** Sanity'de duran gövde: sayı, konu, kanca ve SEO belgenin alanlarından gelir. */
export type SparkReportBody = Omit<SparkReport, 'number' | 'subject' | 'hook' | 'seo'>

// Sektör raporu Nº 02 DORA (layout "dora", metin Spark/sector reports/
// Spark Sektör Raporu DORA.md). Bauspar gibi `reportBody` iki dilli JSON;
// bölümler sıralı bloklardan oluşur. Metin içinde **kalın**, *italik* ve
// [metin](service:slug) hizmet linki işaretleri DoraInline'da çözülür.

export type DoraBlock =
  | { type: 'p'; text: string }
  /** Küçük puntolu italik not. */
  | { type: 'note'; text: string }
  /** Bölüm içi alt başlık (h3). */
  | { type: 'h'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  /** Tablo; dar ekranda her satır bir kart. `figures`: ilk sütun büyük mono rakam. */
  | { type: 'table'; head: string[]; rows: string[][]; figures?: boolean }

export interface DoraSection {
  id: string
  head: ReportHead
  blocks: DoraBlock[]
}

export type DominoService = 'app' | 'card' | 'transfer'
export type DominoCountry = 'DE' | 'NL' | 'FR' | 'ES'
/** Yedek: listedeki bir sağlayıcı (P1, P2) ya da listede olmayan ikinci işlemci / ikincil veri merkezi. */
export type DominoBackupTarget = string

export interface DominoProvider {
  id: string
  name: string
}

export interface DominoInstitution {
  id: string
  name: string
  type: string
  country: DominoCountry
  deps: Partial<Record<DominoService, string[]>>
  backups: { service: DominoService; from: string; to: DominoBackupTarget }[]
}

export interface DominoContent {
  providers: DominoProvider[]
  institutions: DominoInstitution[]
  /** Listede olmayan yedeklerin adı (proc2, dc2). */
  backupNames: Record<string, string>
  countries: Record<DominoCountry, string>
  services: Record<DominoService, string>
  labels: {
    stage: string
    choose: string
    pull: string
    replay: string
    reset: string
    down: string
    backup: string
    informed: string
    dependsOn: string
    hint: string
    counters: { institutions: string; countries: string; services: string; notice: string }
    noticeNormal: string
    noticeDora: string
    noticeNote: string
    /** {institutions} {countries} {services} */
    resultNormal: string
    /** {services} {rerouted} */
    resultDora: string
    sharedRail: string
    modeNormal: string
    modeDora: string
  }
}

export interface DoraPhoneContent {
  account: string
  sceneLabel: string
  s1: {
    balanceLabel: string
    balance: string
    banner: string
    pendingHeading: string
    pendingLabel: string
    rows: { label: string; amount: string }[]
    support: string
  }
  s2: {
    pushApp: string
    push: string
    info: string
    rowLabel: string
    rowAmount: string
    queuedLabel: string
    time: string
  }
  s3: {
    title: string
    before: string
    after: string
    note: string
  }
}

export interface SparkDoraReport {
  number: number
  subject: string
  hook: string
  seo: PageSeo
  nav: { id: string; label: string }[]
  hero: {
    meta: string[]
    bigNo: string
    titleLead: string
    titleCut: string
    sub: string
    glance: { heading: string; items: string[] }
  }
  origin: DoraSection & {
    timeline: {
      heading: string
      events: { date: string; text: string }[]
      /** "Bugün" işareti bu sıradaki olaydan sonra (Flare). */
      today: { date: string; label: string; after: number }
    }
  }
  scope: DoraSection
  pillars: DoraSection
  domino: DoraSection & { note: string; after: DoraBlock[]; sim: DominoContent }
  scorecard: DoraSection
  challenges: DoraSection
  solved: DoraSection
  story: {
    id: string
    head: ReportHead
    intro: string
    lead: string
    scenes: { title: string; body: string }[]
    summary: string
    phone: DoraPhoneContent
  }
  market: DoraSection
  outcomes: DoraSection
  uk: DoraSection
  turkey: DoraSection
  desks: DoraSection & {
    items: { title: string; scenario: string; options: { key: string; text: string }[]; take: string }[]
  }
  calendar: DoraSection
  note: DoraSection
  close: { text: string; bookLabel: string }
  sources: { head: ReportHead; groups: { heading: string; items: { label: string; href: string }[] }[]; note: string }
}

export type SparkDoraReportBody = Omit<SparkDoraReport, 'number' | 'subject' | 'hook' | 'seo'>

// Sektör raporları Nº 03 PSD3, PSR ve FiDA (layout "psd3"). Metin
// src/content/sector/psd3-fida.json'da; "[n]" kaynak linki, "**...**" kalın.
// "{n}", "{total}", "{score}" yer tutucuları kodda doldurulur.
export interface Psd3Card {
  tag: string
  first: string
  body: string
}

export interface Psd3View {
  label: string
  text: string
}

export interface Psd3Message {
  app: string
  text: string
  sub?: string
  /** Ink çerçeveli, iyi sonuçlanan mesaj (prototip `.msg.good`). */
  good?: true
}

export interface Psd3StoryMoment {
  year: string
  title: string
  rule: string
  build: string
  today: { text: string; messages: Psd3Message[] }
  after: { text: string; messages: Psd3Message[] }
}

export interface Psd3Firm {
  name: string
  /** Uyum yükü, 0 ile 10. */
  x: number
  /** Yeni gelir alanı, 0 ile 10. */
  y: number
  tone: 'green' | 'amber' | 'red'
  verdict: string
  changes: string
  next: string
  useCase: string
}

export interface SparkPsd3Report {
  number: number
  subject: string
  hook: string
  /** Ana sayfa kartının link etiketi (belgede `cardLinkLabel`). */
  cardLinkLabel: string
  seo: PageSeo
  /** Header altındaki yapışkan bölüm şeridi (ReportNav). */
  nav: ReportNavProps['items']
  hero: {
    meta: string[]
    bigNo: string
    titleLead: string
    titleCut: string
    sub: string
    figures: ReportCountFigure[]
  }
  short: { head: ReportHead; cards: Psd3Card[]; view: Psd3View }
  status: {
    head: ReportHead
    tabsLabel: string
    tabs: { id: string; label: string; items: { date: string; text: string; state: 'done' | 'now' | 'future'; chip: string }[] }[]
  }
  live: {
    head: ReportHead
    checkHeading: string
    checkNote: string
    stackLabel: string
    /** Payee check sonuçları: değer, açıklama ve çubuktaki pay (yüzde). */
    stack: { value: string; text: string; share: number }[]
    surveyHeading: string
    surveyNote: string
    survey: { value: string; text: string }[]
    lessonsHeading: string
    lessons: string[]
    view: Psd3View
    listHeading: string
    list: { date: string; chip: string; state: 'done' | 'next'; text: string }[]
  }
  changes: {
    head: ReportHead
    oldLabel: string
    newLabel: string
    note: string
    practiceLabel: string
    items: { title: string; who: string; old: string; new: string; practice: string; sources: number[] }[]
  }
  fida: {
    head: ReportHead
    sliderLabel: string
    monthTemplate: string
    start: number
    max: number
    step: number
    phases: { month: number; text: string }[]
    /** month -1: kapsam dışı. */
    cells: { name: string; month: number; phase: string }[]
    mechanics: { key: string; text: string }[]
  }
  story: {
    head: ReportHead
    clock: string
    modes: { id: 'today' | 'after'; label: string }[]
    ruleLabel: string
    buildLabel: string
    moments: Psd3StoryMoment[]
  }
  game: {
    head: ReportHead
    scoreLabel: string
    sideNote: string
    caseTemplate: string
    resultLabel: string
    resultTemplate: string
    /** 5 ve üstü, 3 ve üstü, altı. */
    tiers: string[]
    rightLabel: string
    wrongLabel: string
    nextLabel: string
    seeResultLabel: string
    againLabel: string
    copyLabel: string
    copiedLabel: string
    shareTemplate: string
    cases: { question: string; options: string[]; answer: number; explanation: string; sources: number[] }[]
  }
  impact: {
    head: ReportHead
    chartLabel: string
    axisX: string
    axisY: string
    /** Sol üst, sağ üst, sol alt, sağ alt. */
    quadrants: string[]
    ofTemplate: string
    loadLabel: string
    roomLabel: string
    changesLabel: string
    nextLabel: string
    useCaseLabel: string
    firms: Psd3Firm[]
  }
  models: {
    head: ReportHead
    /** id "all" hepsini gösterir; diğerleri `builders` değerleri. */
    filters: { id: string; label: string }[]
    numberTemplate: string
    triggerLabel: string
    moneyLabel: string
    useCaseLabel: string
    items: { name: string; trigger: string; money: string; builders: string[]; builderLabels: string[]; useCase: string }[]
  }
  uk: {
    head: ReportHead
    table: { columns: string[]; rows: { label: string; eu: string; uk: string }[] }
    figuresHeading: string
    figures: { value: string; text: string; warn?: true }[]
    figuresNote: string
    cards: Psd3Card[]
    journey: {
      heading: string
      note: string
      stopsLabel: string
      steps: { step: string; name: string; stops: string; defences: { title: string; text: string; field?: string }[] }[]
    }
    view: Psd3View
  }
  note: {
    head: ReportHead
    quote: string
    paragraphs: string[]
    signature: string
    checklistLabel: string
    checklist: string[]
  }
  close: { title: string; text: string; bookLabel: string; gameLabel: string }
  sources: { head: ReportHead; sourceTemplate: string; items: { label: string; href: string }[]; foot: string }
}

export type SparkPsd3ReportBody = Omit<SparkPsd3Report, 'number' | 'subject' | 'hook' | 'seo' | 'cardLinkLabel'>

// Sektör raporları Nº 04 KYC ve KYB (layout "kyc"). Metin
// src/content/sector/kyc-kyb.json'da; "[n]" kaynak linki, "**...**" kalın.
// Kart, görüş kutusu ve satır içi metin PSD3 raporununkiyle aynı.
export interface KycMessage {
  app: string
  text: string
  sub?: string
  /** Ink çerçeveli mesaj (referans `.msg.good`). */
  good?: true
  /** Negative çerçeveli mesaj (referans `.msg.bad`). */
  bad?: true
}

/** Tablo: ilk sütun satır başlığı (`label`), kalanı hücreler. */
export interface KycTable {
  columns: string[]
  rows: { label: string; cells: string[] }[]
}

/** Yöntem durumu: 1 ana yöntem, 0 yedek, -1 yok. */
export type KycMethodState = 1 | 0 | -1

export type KycTone = 'green' | 'red' | 'amber'

export interface SparkKycReport {
  number: number
  subject: string
  hook: string
  cardLinkLabel: string
  seo: PageSeo
  hero: {
    meta: string[]
    bigNo: string
    titleLead: string
    titleCut: string
    sub: string
    figures: { value: string; label: string }[]
  }
  short: { head: ReportHead; cards: Psd3Card[]; view: Psd3View }
  market: {
    head: ReportHead
    layers: { key: string; title: string; text: string; question: string }[]
    sizeHeading: string
    sizeTable: KycTable
    sizeNote: string
    cards: { tag: string; body: string }[]
  }
  rules: {
    head: ReportHead
    todayLabel: string
    afterLabel: string
    legend: string
    mainLabel: string
    fallbackLabel: string
    noneLabel: string
    methods: { name: string; before: KycMethodState; after: KycMethodState; today: string; afterText: string; sources: number[] }[]
    timelineHeading: string
    timeline: { date: string; text: string; state: 'done' | 'now' | 'future'; chip: string }[]
    cards: Psd3Card[]
    view: Psd3View
  }
  map: {
    head: ReportHead
    chartLabel: string
    /** Eksen etiketleri; sondaki ok SVG çizgi olarak kodda. */
    axisX: string
    axisY: string
    /** Sol üst, sağ üst, sol alt, sağ alt. */
    quadrants: string[]
    strengthLabel: string
    weaknessLabel: string
    moveLabel: string
    /** x: zincirin ne kadarı, y: 2027 kurallarına hazırlık; 0 ile 10. */
    types: { name: string; x: number; y: number; verdict: string; tone: KycTone; players: string[]; strength: string; weakness: string; move: string }[]
    tableHeading: string
    table: KycTable
  }
  position: {
    head: ReportHead
    table: { columns: string[]; rows: { label: string; cells: string[]; chip: { text: string; tone: KycTone } }[] }
    ways: { key: string; title: string; tag?: string; text: string }[]
  }
  kyb: {
    head: ReportHead
    stepLabel: string
    daysLabel: string
    ongoingLabel: string
    todayLabel: string
    whoLabel: string
    nextLabel: string
    /** days: bugünkü tahmin (0 sürekli); factor: çözümlerle kalan pay. */
    steps: { name: string; days: number; factor: number; today: string; who: string; next: string }[]
    barToday: string
    barFast: string
    /** Gün toplamının ondalık ayracı ("." ya da ","). */
    decimal: string
    note: string
    ideasHeading: string
    ideas: { stage: string; title: string; text: string }[]
    view: Psd3View
  }
  marketing: { head: ReportHead; items: { key: string; title: string; text: string }[]; view: Psd3View }
  money: {
    head: ReportHead
    volumeLabel: string
    /** Kaydırıcının adımları (aylık doğrulama). */
    volumes: number[]
    startIndex: number
    note: string
    field: { label: string; text: string }
    billLabel: string
    sourcesLabel: string
    billSources: number[]
    currency: string
    /** Fatura = max((hacim - free) × price, minimum); minimum kullanımı geçerse çubuk taralı. */
    plans: { name: string; terms: string; price: number; minimum: number; free: number }[]
    streamsHeading: string
    streams: { title: string; text: string }[]
    view: Psd3View
  }
  voices: {
    head: ReportHead
    items: { who: string; chip: string; tone: KycTone; quote: string; text: string }[]
    gapsHeading: string
    gaps: KycTable
  }
  story: {
    head: ReportHead
    clock: string
    questionLabel: string
    years: { year: string; title: string; messages: KycMessage[]; text: string; question: string }[]
  }
  uk: {
    head: ReportHead
    table: { columns: string[]; rows: { label: string; eu: string; uk: string }[] }
    figures: { value: string; text: string }[]
    paths: {
      heading: string
      note: string
      euLabel: string
      ukLabel: string
      stepLabel: string
      euClock: string
      ukClock: string
      backLabel: string
      nextLabel: string
      againLabel: string
      steps: { eu: KycMessage[]; uk: KycMessage[]; euWhy: string; ukWhy: string }[]
    }
    view: Psd3View
  }
  next: {
    head: ReportHead
    items: { key: string; title: string; text: string; chip: string; level: 'high' | 'medium' }[]
    risks: { tag: string; text: string }[]
  }
  note: {
    head: ReportHead
    quote: string
    paragraphs: string[]
    signature: string
    checklistLabel: string
    checklist: string[]
  }
  close: { title: string; text: string; bookLabel: string; storyLabel: string }
  sources: { head: ReportHead; sourceTemplate: string; items: { label: string; href: string }[]; foot: string }
}

export type SparkKycReportBody = Omit<SparkKycReport, 'number' | 'subject' | 'hook' | 'seo' | 'cardLinkLabel'>

// Sektör raporları Nº 05 Almanya KOBİ bankacılığı (layout "sme"). Metin
// src/content/sector/de-sme.json'da; "[n]" kaynak linki, "**...**" kalın.
// `reading` alanları fspark9 yorumu: sayfada "Bizim okumamız" işaretiyle ayrılır.
export type SmeGroup = 'traditional' | 'digital' | 'licensed' | 'credit'
export type SmePath = 'sparkasse' | 'digital'

export interface SmePlayer {
  key: string
  name: string
  group: SmeGroup
  /** Platform genişliği, 0 ile 10. */
  x: number
  /** Bilanço gücü, 0 ile 10. */
  y: number
  /** Etiketin noktaya göre yeri. */
  side: 'l' | 'r' | 't' | 'b'
  pitch: string
  edge: string
  weak: string
}

export interface SmeAccount {
  name: string
  base: number
  free: number
  per: number
  /** Fiyat KDV hariç yazılıyor (Qonto, Holvi, Kontist). */
  vat: boolean
}

export interface SmeChoice {
  key: string
  label: string
  result: string
}

export interface SmeDoor {
  key: string
  name: string
  /** Kumbaraya koyabildiği tutar (euro). */
  amount: number
  /** half: yarım açılıyor, closed: açılmıyor. */
  state: 'half' | 'closed'
  verdict: string
  text: string
  /** Yola göre değişen metin; yoksa `text`. */
  textBy?: Partial<Record<SmePath, string>>
}

/** 05 Mevduat: 100 jetonun bir parçası (N26 alt anahtarı). */
export type SmeTokenTone = 'ink' | 'stone' | 'flare'

export interface SmeDepositBank {
  key: string
  name: string
  /** Krediye dönen jeton, 100 üzerinden tam sayı. */
  tokens: number
  card: string
  /** Izgaranın ekran okuyucu cümlesi. */
  aria: string
  /** Alt anahtar: açılınca Flare kalan jeton sayısı ve isteğe bağlı parçalar (lejant). */
  split?: {
    label: string
    tokens: number
    aria: string
    parts?: { label: string; value: string; tokens: number; tone: SmeTokenTone }[]
  }
  note?: string
}

/** 06 Merdiven: kredi verenin tutar aralığı (euro) ve karşıladığı vade modları; `fits` null ise vade açıklanmamış. */
export interface SmeLender {
  key: string
  name: string
  min: number
  max: number
  fits: SmeTerm[] | null
  amount: string
  term: string
  price: string
  money: string
}

export type SmeTerm = '12' | '60'

export interface SmeTimelineEvent {
  /** "2025-10": konum ve geçmiş/gelecek ayrımı. */
  at: string
  date: string
  title: string
  text: string
  who: string
}

export interface SparkSmeReport {
  number: number
  subject: string
  hook: string
  cardLinkLabel: string
  seo: PageSeo
  readingLabel: string
  hero: {
    meta: string[]
    bigNo: string
    titleLead: string
    titleCut: string
    titleTail: string
    sub: string
    twins: ReportCountFigure[]
    twinsLine: string
  }
  ticker: string[]
  short: {
    head: ReportHead
    items: { title: string; text: string; reading?: string }[]
    questionLabel: string
    question: string
  }
  map: {
    head: ReportHead
    chartLabel: string
    axisX: string
    axisY: string
    gapLabel: string
    legend: Record<SmeGroup, string>
    labels: { pitch: string; edge: string; weak: string }
    hint: string
    players: SmePlayer[]
    note: string
    qonto: { button: string; reset: string; x: number; y: number; text: string; reading: string }
  }
  cost: {
    head: ReportHead
    sliderLabel: string
    unit: string
    listLabel: string
    perMonth: string
    currency: string
    termsTemplate: string
    termsNoneTemplate: string
    vatLabel: string
    vatTag: string
    vatNote: string
    accounts: SmeAccount[]
    sparkasse: { label: string; text: string }
    lesson: string
    note: string
  }
  story: {
    head: ReportHead
    intro: string
    stickyTitle: string
    monthLabel: string
    pathLabels: Record<SmePath, string>
    pickFirst: string
    changeLabel: string
    questionLabel: string
    resultLabel: string
    found: { month: number; title: string; text: string; question: string; options: { key: SmePath; label: string; sub: string; result: string }[] }
    cash: { month: number; title: string; text: string; results: Record<SmePath, string> }
    crisis: { month: number; title: string; texts: Record<SmePath, string>; question: string; choices: Record<SmePath, SmeChoice[]> }
    credit: {
      month: number
      title: string
      text: string
      goal: number
      barLabel: string
      missingTemplate: string
      bestTemplate: string
      doorsLabel: string
      triedLabel: string
      doors: SmeDoor[]
      finalLine: string
      finalNote: string
    }
    invoice: { month: number; title: string; text: string; deadline: string; countdownTemplate: string; question: string }
  }
  deposits: {
    head: ReportHead
    countryLabel: string
    banksLabel: string
    /** "{n} / 100" */
    outOfTemplate: string
    countries: { key: string; label: string; banks: SmeDepositBank[] }[]
    lines: string[]
    reading: string
  }
  gap: {
    head: ReportHead
    stats: ReportCountFigure[]
    intro: string
    amountLabel: string
    termLabel: string
    terms: Record<SmeTerm, string>
    ticks: { at: number; label: string }[]
    rowLabels: { amount: string; term: string; price: string; money: string }
    undisclosed: string
    players: SmeLender[]
    baseline: string
    youlend: { name: string; tag: string; amount: string; term: string; price: string; money: string }
    lines: Record<SmeTerm, string>
    scale: { text: string; tag: string }
    dealsTitle: string
    deals: { date: string; text: string }[]
    dealsLine: string
    uk: {
      title: string
      intro: string
      button: string
      steps: { title: string; sub: string }[]
      result: string
      footnote: string
      stats: { value: string; text: string }[]
      note: string
    }
    reading: string
  }
  mirror: {
    head: ReportHead
    toggleLabel: string
    sides: Record<SmePath, string>
    columns: { stage: string; complaint: string; want: string }
    rows: { stage: string; digital: string; traditional: string; want: string }[]
    refs: string
    scoresLabel: string
    scores: { name: string; score: number; count: string }[]
    scoreRefs: string
    scoreReading: string
    caveat: string
  }
  timeline: {
    head: ReportHead
    today: string
    todayLabel: string
    whoLabel: string
    years: string[]
    events: SmeTimelineEvent[]
    effectsHeading: string
    effects: { title: string; text: string }[]
  }
  gaps: {
    head: ReportHead
    evidenceLabel: string
    chanceLabel: string
    items: { key: string; title: string; evidence: string; chance: string }[]
  }
  note: {
    head: ReportHead
    intro: string
    questions: string[]
    linksLabel: string
    links: { label: string; slug: string }[]
  }
  sources: {
    head: ReportHead
    sourceTemplate: string
    /** `also`: aynı kaynağın ikinci adresi (aynı numara). */
    groups: { title: string; items: { label: string; href: string; also?: string }[] }[]
    foot: string
  }
}

export type SparkSmeReportBody = Omit<SparkSmeReport, 'number' | 'subject' | 'hook' | 'seo' | 'cardLinkLabel'>

// Sektör raporu Nº 07 Türkiye katılım bankacılığı haritası (layout "katilim").
// Metin `[n]` kaynak işaretleri ve `**kalın**` taşır (Psd3Text). `refs`
// alanları metnin yanındaki kaynak işaretleri ("[62] [63]"), boş olabilir.
export type KatilimCluster = 'trust' | 'state' | 'group' | 'app'
export type KatilimOwner = 'state' | 'foreign' | 'local' | 'independent'

export interface KatilimBank {
  key: string
  name: string
  /** Aktif, milyar TL (yatay eksen, logaritmik; daire alanı). */
  assets: number
  /** Altı aylık net kâr / aktif, yüzde (dikey eksen). */
  ratio: number
  assetsText: string
  ratioText: string
  profitText: string
  cluster: KatilimCluster
  owner: KatilimOwner
  line: string
  /** Kartta görünen dipnot (Emlak Katılım). */
  note?: string
}

export interface KatilimMessage {
  /** system: kurum bildirimi · me: Elif (sağ) · them: Kerem, ev sahibi (sol). */
  kind: 'system' | 'me' | 'them'
  from: string
  text: string
}

export interface KatilimCountFigure extends ReportCountFigure {
  /** Yanında "Bizim hesabımız" etiketi. */
  calc?: boolean
}

export interface SparkKatilimReport {
  number: number
  subject: string
  hook: string
  cardLinkLabel: string
  seo: PageSeo
  readingLabel: string
  calcLabel: string
  questionLabel: string
  hero: {
    meta: string[]
    bigNo: string
    kicker: string
    titleLead: string
    titleCut: string
    sub: string
    figures: ReportCountFigure[]
  }
  short: {
    head: ReportHead
    items: { text: string; calc?: boolean }[]
    reading: string
  }
  map: {
    intro: string
    axisX: string
    axisY: string
    columns: { bank: string; assets: string; ratio: string; profit: string; cluster: string; owner: string }
    clusters: Record<KatilimCluster, string>
    banks: KatilimBank[]
    strips: string[]
    owner: {
      button: string
      groups: { key: KatilimOwner; label: string; banks: string[] }[]
      cardLabels: Record<KatilimOwner, string>
      note: string
    }
    merge: { button: string; name: string; assets: number; ratio: number; assetsText: string; ratioText: string; text: string }
  }
  photo: {
    head: ReportHead
    series: { assets: string; collected: string; lent: string; banks: string }
    points: {
      period: string
      assets: number
      collected?: number
      lent?: number
      assetsText: string
      collectedText?: string
      lentText?: string
      banksText?: string
      refs: string
    }[]
    chartNote: string
    figures: ReportFigure[]
    reading: string
    september: { title: string; sub: string; cards: { bank: string; text: string; refs: string }[]; note: string }
  }
  table: {
    head: ReportHead
    filters: { all: string; new: string; state: string; takeover: string }
    events: { date: string; tag: 'new' | 'state' | 'takeover'; text: string; refs: string }[]
    cards: { title: string; text: string; refs: string }[]
    reading: string
  }
  clusters: {
    head: ReportHead
    setupLabel: string
    tabs: {
      key: KatilimCluster
      label: string
      definition: string
      banks: { name: string; text: string; refs: string; setup?: boolean; calc?: boolean }[]
      reading: string
    }[]
  }
  build: {
    head: ReportHead
    bars: string[]
    barsNote: string
    exampleLabel: string
    stuckLabel: string
    empty: string
    options: { title: string; bars: number[]; example: string; stuck: string; question: string }[]
    always: string
    sameTitle: string
    same: { area: string; state: string; why: string; refs: string }[]
    hardTitle: string
    hard: { text: string; refs: string }[]
    reading: string
  }
  home: {
    head: ReportHead
    figures: KatilimCountFigure[]
    savings: { title: string; rows: { label: string; value: string }[]; foot: string; text: string }
    bridge: {
      title: string
      bank: string
      saving: string
      countries: { key: string; name: string; reverse: boolean; product: string; line: string; refs: string }[]
      link: { label: string; formatSlug: string; episodeSlug: string }
    }
    race: { text: string; refs: string }[]
    reading: string
  }
  story: {
    head: ReportHead
    walletLabel: string
    walletItems: string[]
    years: {
      year: string
      title: string
      text: string
      messages: KatilimMessage[]
      /** Bu yıl cüzdandaki kurum sayısı (walletItems'ın ilk n'i). */
      wallet: number
      question: string
      source?: string
    }[]
    fiction: string
  }
  open: {
    head: ReportHead
    labels: { today: string; gap: string; edge: string }
    items: { title: string; today: string; refs: string; gap: string; edge: string }[]
    reading: string
  }
  note: { head: ReportHead & { lede: string }; questions: string[]; signature: string }
  close: { title: string; text: string; bookLabel: string; serviceLabel: string; serviceSlug: string; storyLabel: string }
  sources: {
    head: ReportHead
    intro: string
    sourceTemplate: string
    items: { parts: { label: string; href: string }[] }[]
  }
}

export type SparkKatilimReportBody = Omit<SparkKatilimReport, 'number' | 'subject' | 'hook' | 'seo' | 'cardLinkLabel'>

// Sektör raporu Nº 08 Almanya bireysel bankacılık (layout "retail").
// Metin `[n]` kaynak işaretleri ve `**kalın**` taşır (Psd3Text). `refs`
// alanları metnin yanındaki kaynak işaretleri ("[62] [63]"), boş olabilir.
export type RetailCamp = 'kale' | 'ozel' | 'direkt' | 'app' | 'yeni'
export type RetailStep = 'y' | 'p' | 'n'
export type RetailTag = 'move' | 'response' | 'rule' | 'rival'

export interface RetailPlayer {
  key: string
  name: string
  camp: RetailCamp
  /** Daire büyüklüğü (milyon); null: sayı yok, kesik halka. */
  size: number | null
  label: string
  refs: string
  line: string
  /** "Sadece yeni gelenler" açıkken parlak kalır. */
  newcomer?: boolean
  /** Etiketin yanında "Bizim hesabımız" ve altta açıklama. */
  calc?: boolean
  calcNote?: string
}

/** Sayan sayı: `to` yoksa (tarih, ok, kesir) sayı sayılmadan olduğu gibi görünür. */
export interface RetailFigure {
  value: string
  label: string
  to?: number
  decimals?: number
  template?: string
}

export interface RetailHead extends ReportHead {
  lede?: string
}

export interface SparkRetailReport {
  number: number
  subject: string
  hook: string
  cardLinkLabel: string
  seo: PageSeo
  readingLabel: string
  calcLabel: string
  questionLabel: string
  hero: { meta: string[]; bigNo: string; kicker: string; titleLead: string; titleCut: string; sub: string; figures: RetailFigure[] }
  short: { head: RetailHead; items: { title: string; text: string }[]; reading: string }
  map: {
    title: string
    intro: string
    camps: { key: RetailCamp; name: string; text: string }[]
    players: RetailPlayer[]
    newButton: string
    newLine: string
    columns: { player: string; camp: string; label: string; line: string }
  }
  photo: {
    head: RetailHead
    series: { banks: string; branches: string }
    points: { year: number; refs: string; banks?: number; banksText?: string; branches?: number; branchesText?: string }[]
    chartNote: string
    chartRefs: string
    pillars: { title: string; rows: string[]; refs: string }[]
    figures: RetailFigure[]
    reading: string
  }
  war: {
    head: RetailHead
    rates: { date: string; text: string; refs: string }[]
    bars: {
      title: string
      button: string
      afterLabel: string
      /** ECB, Trade Republic (ikisi 2,50'de), piyasa ortalaması (1,81). */
      refLines: string[]
      rows: {
        bank: string
        sub?: string
        promo: number
        promoText: string
        after: number
        afterText: string
        afterQual?: string
        afterNote?: string
        afterNoteRefs?: string
        term: string
        refs: string
      }[]
      notes: string[]
    }
    calc: {
      title: string
      intro: string
      amountLabel: string
      rows: { label: string; rate: number; rateText: string; note: string; refs: string }[]
      warn: string
      notes: string[]
    }
    weaponsTitle: string
    weapons: { title: string; text: string; refs: string }[]
    whyTitle: string
    why: { title: string; text: string; refs: string }[]
    reading: string
  }
  camps: {
    head: RetailHead
    tabs: { key: RetailCamp; definition: string; players: { name: string; text: string; refs: string }[]; reading: string }[]
    ladder: {
      title: string
      intro: string
      rungs: string[]
      players: { name: string; steps: RetailStep[]; notes: (string | null)[]; refs: string[] }[]
      always: string
    }
  }
  products: {
    head: RetailHead
    digitalLabel: string
    traditionalLabel: string
    tabs: { label: string; figures: RetailFigure[]; digital: string; traditional: string; traditionalCalc?: boolean; reading: string }[]
  }
  front: {
    head: RetailHead
    filters: Record<'all' | RetailTag, string>
    events: { date: string; tag: RetailTag; text: string; refs: string }[]
    cards: { title: string; text: string; refs: string }[]
    reading: string
  }
  story: {
    head: RetailHead
    walletLabel: string
    years: { year: string; title: string; text: string; messages: KatilimMessage[]; wallet: string[]; question: string; source?: string }[]
    fiction: string
  }
  voice: {
    head: RetailHead
    figures: RetailFigure[]
    switch: { traditional: string; digital: string }
    lists: Record<'traditional' | 'digital', { title: string; data: string; refs: string }[]>
    reading: string
  }
  open: {
    head: RetailHead
    labels: { today: string; gap: string; edge: string }
    items: { title: string; today: string; gap: string; edge: RetailCamp; refs: string }[]
    reading: string
  }
  note: { head: RetailHead & { lede: string }; questions: string[]; signature: string }
  close: { title: string; text: string; bookLabel: string; serviceLabel: string; serviceSlug: string; storyLabel: string }
  sources: { head: ReportHead; intro: string; sourceTemplate: string; items: { parts: { label: string; href: string }[] }[] }
}

export type SparkRetailReportBody = Omit<SparkRetailReport, 'number' | 'subject' | 'hook' | 'seo' | 'cardLinkLabel'>

// Sektör raporları Nº 10 Almanya'da online ödeme, mini rapor (layout "pay").
// Metin src/content/sector/almanya-online-odeme.json'da (Spark/Sector-almanya-online-odeme/).
export interface PayFigure {
  value: string
  label: string
}

export interface PayHead extends ReportHead {
  lede?: string
}

/** Yatay çubuk satırı: `value` genişliği, `text` ekrandaki sayıyı verir. */
export interface PayBar {
  label: string
  value: number
  text: string
  highlight?: boolean
}

export interface SparkPayReport {
  number: number
  subject: string
  hook: string
  cardLinkLabel: string
  seo: PageSeo
  readingLabel: string
  hero: { meta: string[]; bigNo: string; kicker: string; titleLead: string; titleCut: string; sub: string; figures: PayFigure[] }
  note: { head: PayHead; paragraphs: string[]; signature: string }
  size: {
    head: PayHead
    chartTitle: string
    bars: PayBar[]
    chartNote: string
    figures: PayFigure[]
    reach: {
      title: string
      text: string
      shopsLabel: string
      salesLabel: string
      rows: { label: string; shops: number; shopsText: string; sales: number; salesText: string }[]
      note: string
    }
  }
  how: {
    head: PayHead
    /** Anahtarın iki konumu; adımların `texts` dizisi aynı sırada. */
    switch: string[]
    steps: { title: string; texts: string[] }[]
    reading: string
    origin: { title: string; text: string }
    why: { title: string; bars: PayBar[]; note: string }
  }
  compare: { head: PayHead; columns: string[]; rows: string[][]; note: string }
  cost: {
    head: PayHead
    figures: PayFigure[]
    note: string
    after: { title: string; text: string; figures: PayFigure[]; note: string; reading: string }
  }
  law: { head: PayHead; cards: { who: string; value: string; text: string }[]; paragraphs: string[] }
  result: { head: PayHead; reading: string; questionsTitle: string; questions: string[] }
  close: { title: string; text: string; bookLabel: string; packagesLabel: string; reportLabel: string; reportSlug: string }
  sources: { head: ReportHead; intro: string; sourceTemplate: string; items: { label: string; href: string }[] }
}

export type SparkPayReportBody = Omit<SparkPayReport, 'number' | 'subject' | 'hook' | 'seo' | 'cardLinkLabel'>

// Sektör raporları Nº 09 İngiltere KOBİ bankacılığı (layout "uksme"). Metin
// src/content/sector/uk-sme.json'da (Spark/sector reports/spark-uk-sme.html
// DATA'sından betikle çıkarıldı, her cümle spark-uk-sme-icerik-tr-en.md'ye
// karşı doğrulandı). "[n]" kaynak linki; kaynak numaraları 1 ile 153, iki dilde aynı.
export type UkGroup = 'big' | 'rel' | 'dig' | 'plat' | 'spec' | 'nonbank'
export type UkMetric = 'deposits' | 'loans' | 'ldr' | 'pbt'

export interface UkStat {
  value: string
  label: string
}

export interface UkMapPlayer {
  key: string
  name: string
  group: UkGroup
  /** Yüzde, soldan. */
  x: number
  /** Yüzde, alttan. */
  y: number
  text: string
  /** Bilanço satırının anahtarı (harita kartında dört rakam, tabloda vurgulu satır). */
  bank?: string
}

export interface UkBalanceRow {
  key: string
  name: string
  group: UkGroup
  /** Milyar sterlin. */
  deposits: number
  loans: number
  /** Yüzde. */
  ldr: number
  pbt: number
  sme: string
  refs: string
}

export type UkBlock =
  | { type: 'stats'; items: UkStat[] }
  | {
      type: 'table'
      title?: string
      columns: string[]
      rows: string[][]
      /** Kart tablosu: "n" satırlar sadece şahıs filtresiyle gizlenir. */
      filter?: { all: string; only: string }
      flags?: ('y' | 'n' | 'm')[]
    }
  | { type: 'accordion'; title: string; items: { title: string; text: string }[] }
  | { type: 'cards'; title?: string; columns: number; verdicts?: boolean; items: { title: string; tag?: string; who?: string; text: string }[] }
  | { type: 'note'; text: string }
  | { type: 'chips'; title: string; items: { label: string; detail?: string }[] }
  | { type: 'tabs'; items: { label: string; title: string; text: string; list: string[] }[] }

export interface UkBoardTab {
  key: string
  label: string
  rows: { rank: number | null; name: string; value: number; group: UkGroup }[]
}

export interface SparkUkReport {
  number: number
  subject: string
  hook: string
  cardLinkLabel: string
  seo: PageSeo
  readingLabel: string
  hero: {
    meta: string[]
    bigNo: string
    titleLead: string
    titleCut: string
    sub: string
    lead: string
    stats: UkStat[]
    cta: string
  }
  ticker: string[]
  short: {
    head: ReportHead
    items: { title: string; text: string }[]
    questionLabel: string
    question: string
    /** Özetin altında, PDF sayfasına giden sessiz satır. */
    pdfLabel: string
  }
  players: {
    head: ReportHead
    stats: UkStat[]
    labels: { who: string; what: string; status: string; examples: string; more: string }
    groups: { group: UkGroup; name: string; count: string; what: string; who: string; status: string }[]
    termsTitle: string
    terms: { term: string; text: string }[]
  }
  map: {
    head: ReportHead
    /** [sol, sağ] */
    axisX: string[]
    /** [alt, üst] */
    axisY: string[]
    emptyLabel: string
    emptyTitle: string
    empty: string
    hint: string
    legend: Record<UkGroup, string>
    players: UkMapPlayer[]
  }
  balance: {
    head: ReportHead
    ask: string
    metrics: { key: UkMetric; question: string; label: string; explain: string }[]
    unit: string
    ldrUnit: string
    fullTitle: string
    fullHint: string
    columns: string[]
    nonbankTitle: string
    nonbankIntro: string
    nonbankColumns: string[]
    readingTitle: string
    readings: { title: string; text: string }[]
    detailLabels: Record<UkMetric, string>
    rows: UkBalanceRow[]
    nonbank: { name: string; group: UkGroup; what: string; scale: string; money: string }[]
  }
  board: {
    head: ReportHead
    note: string
    rankLabel: string
    tabs: UkBoardTab[]
  }
  /** 06 ile 11: ortak bloklardan kurulan bölümler. */
  sections: { id: string; head: ReportHead; blocks: UkBlock[] }[]
  money: {
    head: ReportHead
    barsTitle: string
    bars: { year: string; value: number }[]
    stat: string
    statLabel: string
    modelsTitle: string
    models: { name: string; who: string; text: string }[]
    note: string
  }
  story: {
    head: ReportHead
    yourCall: string
    whatHappened: string
    next: string
    doorsLabel: string
    endTitle: string
    endBody: string
    endNote: string
    restart: string
    stages: {
      when: string
      title: string
      text: string
      question: string
      /** door: bitiş kartındaki kısa kapı adı. */
      options: { label: string; result: string; door: string }[]
      happened: string
    }[]
  }
  mirror: {
    head: ReportHead
    /** [söylenen, arkasındaki boşluk, çözüme en yakın] */
    columns: string[]
    items: { quote: string; evidence: string; gap: string; fix: string }[]
  }
  calendar: {
    head: ReportHead
    pastLabel: string
    futureLabel: string
    impactLabel: string
    events: { date: string; past: boolean; title: string; what: string; impact: string }[]
  }
  gaps: {
    head: ReportHead
    evidenceLabel: string
    readingLabel: string
    items: { title: string; evidence: string; reading: string }[]
  }
  note: {
    head: ReportHead
    intro: string
    questions: string[]
    linksLabel: string
    links: { label: string; slug: string }[]
    disclaimer: string
  }
  sources: {
    /** label: "19 Kasım 2026 itibarıyla" */
    head: ReportHead
    sourceTemplate: string
    groups: { title: string; items: { n: number; label: string; href: string }[] }[]
  }
}

export type SparkUkReportBody = Omit<SparkUkReport, 'number' | 'subject' | 'hook' | 'seo' | 'cardLinkLabel'>

export interface PageSeo {
  title: string
  description: string
  ogImage?: SanityImage
  noIndex?: boolean
}

// ─────────────────────────────────────────────
// Kilitli müşteri raporları (/locked/[client])
// Kapsam dışı: Sanity'ye taşınmaz (bkz. CLAUDE.md "Veri akışı").
// ─────────────────────────────────────────────

export interface LockedGateContent {
  title: string
  text: string
  label: string
  btn: string
  err: string
}

// ── Report body (fspark9-locked-fuzul-claude-code-brief.md) ──
// Block shape mirrors the reference file's actual DOM structure (ported by
// a jsdom extraction script, not hand-retyped, to guarantee the copy is
// byte-exact — see fuzul/fspark9-locked-fuzul-claude-code-brief.md).
// `html` fields hold small, trusted, developer-authored rich-text
// fragments (strong/em/br/<span class="src"><a href="#k1">[1]</a></span>
// source refs) — never user input. Bank-logo slots inside table/heat cells
// are the literal `<span class="bl" data-bank="slug"></span>` markup from
// the source; components parse that prefix out (see parseBankPrefix) and
// render a real BankLogo instead of raw-rendering it.

export interface ReportSourceIds {
  sourceIds?: string[]
}

export interface HtmlBlock extends ReportSourceIds {
  kind: 'prose' | 'pull' | 'small'
  html: string
}

export interface H3Block {
  kind: 'h3'
  text: string
}

export interface NoteBlock {
  kind: 'note'
  html: string
}

export interface ListBlock {
  kind: 'list'
  items: string[]
}

export interface TableCell {
  tag: string
  cls: string
  html: string
}

export interface TableBlock {
  kind: 'table'
  isHeat: boolean
  head: string[] | null
  /** non-null when the original used data-fill (bank-rows / heat-rows / refs) — computed, not content */
  bodyFillAttr: string | null
  rows: TableCell[][] | null
  minWidth: string | null
}

export interface DetailsBlock {
  kind: 'details'
  sumT: string
  sumH: string
  table: TableBlock
}

export interface MeterInfo {
  ariaLabel: string
  fillPct: number
  labels: { leftStyle: string; goal: boolean; text: string }[]
}

export type ChartKey =
  | 'growth'
  | 'shareSteps'
  | 'share'
  | 'bubble'
  | 'capital'
  | 'points'
  | 'rates'
  | 'kt'
  | 'tfs'
  | 'fzbranch'
  | 'map'

export interface FigureBlock {
  kind: 'figure'
  title: string
  sub: string
  segButtons: { mode: string; label: string }[] | null
  legendItems: { color: string; label: string }[] | null
  meter: MeterInfo | null
  chart: ChartKey | null
  chartAria: string | null
  caption: string | null
  detailsNested: DetailsBlock | null
}

export interface HomesBlock {
  kind: 'homes'
  items: { title: string; on: number; big: string; small: string }[]
  legend: string[]
}

export interface JourneyBlock {
  kind: 'journey'
  title: string
  steps: { h5: string; p: string }[]
  bankName: string | null
  bankSlug: string | null
  bankText: string | null
}

export interface TimelineBlock {
  kind: 'timeline'
  items: { date: string; slug: string | null; lg: boolean; title: string; body: string; fz: boolean }[]
}

export interface MoveBlockData {
  kind: 'moveBlock'
  letter: string
  title: string
  intro: string
  moves: { no: string; title: string; body: string; note: string | null }[]
}

export interface TrioCard {
  k: string
  kStyle: string | null
  h4: string
  p: string | null
  dl: { dt: string; dd: string }[] | null
  flow: { tag: string; text: string }[] | null
  fz: boolean
}

export interface TrioBlock {
  kind: 'trio'
  cards: TrioCard[]
}

export interface TwoBlock {
  kind: 'two'
  style: string | null
  cols: ReportBlock[]
}

export interface GroupBlock {
  kind: 'group'
  blocks: ReportBlock[]
}

export type ReportBlock =
  | HtmlBlock
  | H3Block
  | NoteBlock
  | ListBlock
  | TableBlock
  | DetailsBlock
  | FigureBlock
  | HomesBlock
  | JourneyBlock
  | TimelineBlock
  | MoveBlockData
  | TrioBlock
  | TwoBlock
  | GroupBlock

export interface ReportChapter {
  id: string
  nav: string
  eyebrow: string
  heading: string
  lede: string
  blocks: ReportBlock[]
}

export interface ReportHeroStat {
  /** raw html for a plain value (e.g. "%14", "4,92<small>trilyon TL</small>") */
  v: string
  l: string
  sourceIds: string[]
}

export interface ReportHeroContent {
  eyebrow: string
  /** e.g. "Evin<br>Bankası <em>Olmak</em>" — split into lines/em by ReportHero */
  h1: string
  sub: string
  whoB: string
  whoSpan: string
  stats: ReportHeroStat[]
}

export interface ReportSummaryPoint {
  title: string
  body: string
  sourceIds: string[]
}

export interface ReportSummaryContent {
  eyebrow: string
  heading: string
  points: ReportSummaryPoint[]
  proposal: { tagNum: string; tagLabel: string; heading: string; body: string; aside: string }
}

export interface ReportClosingContent {
  eyebrow: string
  /** blockquote innerHTML, incl. <em> */
  quote: string
  lede: string
  signP: string
  contact: string
  method: string
}

export interface ReportChartStrings {
  growth: string[]
  shareSteps: string[]
  grp: { ozel: string; kamu: string; yeni: string }
  shareOther: string
  merged: string
  mergedTipTitle: string
  mergedTipLine1: string
  mergedTipLine2: string
  shareTipSuffix: string
  trn: string
  bn: string
  axAssets: string
  axRoa: string
  tipAssets: string
  tipRoa: string
  tipGrowth: string
  emlakNote: string
  loss: string
  capital: { name: string; caption: string; slug: string }[]
  points: { name: string; value: string; caption: string; slug: string | null }[]
  policy: string
  rateTip: string
  ktCur: string
  ktOther: string
  ktCurTip: string
  ktOtherTip: string
  tfs: string[]
  tfsUnit: string
  fzb: string[]
  branches: string
  map: {
    zone: string
    xl: string
    xr: string
    x: string
    yb: string
    yt: string
    pts: Record<string, string>
    names: Record<string, string>
  }
  lv: Record<'0' | '1' | '2' | '3' | '4', string>
  heat: [string, number[]][]
  facts: [string, string[]][]
  heatSrc: string
  heatSrc2: string
  heatSrc3: string
  note: string
  noteAria: string
  sources: string
  /** the quiet "how could we turn this into a working relationship" link text (NextLine) */
  nextLine: string
  /** topbar "back to the report" link, shown on the working-together page */
  backToReport: string
}

export interface WorkingTogetherItem {
  num: string
  label: string
  lead: string
  detail: string
}

export interface WorkingTogetherContent {
  pageTitle: string
  eyebrow: string
  heroTitle: string
  metaLine: string
  summaryHeading: string
  summaryBody: string
  supportHeading: string
  items: WorkingTogetherItem[]
  closingLabel: string
  ctaLabel: string
  ctaUrl: string
  ctaUrlDisplay: string
  bioName: string
  bioTitle: string
  bioBody: string
  nextStepBadge: string
  nextStepText: string
}

export interface LockedReportContent {
  hero: ReportHeroContent
  summary: ReportSummaryContent
  chapters: ReportChapter[]
  closing: ReportClosingContent
  workingTogether: WorkingTogetherContent
  charts: ReportChartStrings
}

// ─────────────────────────────────────────────
// Marka parçaları (v2 rebuild, brief v4 §7.1)
// src/components/brand/*
// ─────────────────────────────────────────────

/** Bileşenin üzerinde durduğu zemin. `ink`: koyu açılış/kapanış, `paper`: açık zemin (Paper ya da White). */
export type BrandGround = 'paper' | 'ink'

export interface DialProps {
  /** Yanık dilimler, 1..8. Dokuzuncu hiç yazılmaz, hep Flare. */
  lit: readonly number[]
  size: number
  tone?: BrandGround
  className?: string
}

export interface RingOutlineProps {
  className?: string
  /** Yüklemede çizim animasyonu (sadece açılışta). */
  animate?: boolean
  /** İç yarıçap (viewBox birimi, dış 50). Varsayılan 35; ana sayfa telefonda 41.1 (146/120 px). */
  inner?: number
}

export interface LogoProps {
  /** Gövde rengi. `ink`: Paper/White zeminde, `paper`: Ink zeminde. Verilmezse currentColor. */
  tone?: 'ink' | 'paper'
  /** Ekran okuyucu etiketi (marka adı). */
  label: string
  className?: string
}

/**
 * Eğik kenarlı buton. Her örnek randevu penceresini açar (BookingCta).
 * `flare`: sayfa içi ana buton; `paper`: koyu header; `ink`: açık header
 * ve Ink'e ihtiyaç duyan yerler (ör. Allocation "Lock in this split").
 */
export interface CutButtonProps {
  label: string
  tone?: 'flare' | 'paper' | 'ink'
  size?: 'default' | 'header'
  /** Verilirse randevu penceresi yerine bu sayfaya giden link. */
  href?: NavHref
  /** Verilirse sayfa içi çapa (id, "#" olmadan). */
  anchor?: string
  /** `quickCheck`: randevu penceresi yerine Ön Kontrol penceresini açar. */
  opens?: 'booking' | 'quickCheck'
  className?: string
}

export type GoButtonSize = 64 | 48 | 44 | 40

export interface GoButtonProps {
  size: GoButtonSize
  className?: string
}

export interface BackLinkProps {
  href: import('react').ComponentProps<typeof import('@/i18n/navigation').Link>['href']
  label: string
  /** Zemin: `ink` ise Dust, `paper` ise Stone. */
  ground: BrandGround
  className?: string
}

export interface LabelProps {
  children: import('react').ReactNode
  /** Zemin: `ink` ise Dust, `paper` ise Stone. `strong`: Ink (ya da Ink zeminde Paper). */
  ground?: BrandGround
  strong?: boolean
  as?: 'div' | 'span' | 'p' | 'h2'
  className?: string
}

export interface CutWordProps {
  children: import('react').ReactNode
  className?: string
}

// ─────────────────────────────────────────────
// Site çerçevesi (v2): header, mobil menü, footer, mobil randevu
// çubuğu. Veri: Sanity siteSettings (src/sanity/lib/content.ts getChrome).
// ─────────────────────────────────────────────

/** next-intl Link'in kabul ettiği href (pathnames union'ı). */
export type NavHref = import('react').ComponentProps<typeof import('@/i18n/navigation').Link>['href']

export type ServiceSlug = 'zero-to-live' | 'product-strategy' | 'embedded-finance' | 'expansion-gtm'

export interface NavItem {
  label: string
  href: NavHref
}

export interface SiteChrome {
  /** Logonun ekran okuyucu adı. */
  brandName: string
  /** Logo linkinin etiketi (ana sayfaya gider). */
  homeLabel: string
  /** Menünün ilk girişi: ana sayfanın Paketler bölümü (#paketler). */
  packagesLabel: string
  /** Paketlerden sonraki linkler: Work, About, Spark. */
  nav: NavItem[]
  bookLabel: string
  /** Mobil menü katmanının ekran okuyucu adı. */
  menuLabel: string
  menuOpenLabel: string
  menuCloseLabel: string
  footer: {
    email: string
    linkedinHref: string
    linkedinLabel: string
    legalLinks: NavItem[]
    copyright: string
  }
  /** Randevu penceresi (board Booking). calLink Sanity'den. */
  booking: {
    title: string
    meta: string
    closeLabel: string
    poweredBy: string
  }
  /** Yasal sayfaların sekmeleri ve geri linki (board Legal). */
  legal: {
    backLabel: string
    tabsLabel: string
    tabs: NavItem[]
  }
}

// ─────────────────────────────────────────────
// v2 sayfa içerikleri (brief v4 §6.1, §7). Kaynak: site copy v2.
// Veri: src/content/{chrome,home,services,work,about,spark}.ts
// ─────────────────────────────────────────────

export interface PageSeoCopy {
  title: string
  description: string
}

/** Kapanış bloğu (siteSettings.nextStep). Etiket ana sayfada numaralı, diğer sayfalarda numarasız. */
export interface NextStepContent {
  label: string
  /** Ana sayfadaki numaralı etiket ("04 · Next step"). */
  homeLabel: string
  /** Kesimden önceki satırlar, "\n" ile ayrılır (masaüstünde sabit kırılım). */
  headlineLead: string
  /** Flare kesimi alan son satır. */
  headlineCut: string
  steps: string[]
  ctaLabel: string
  /** Butonun altındaki metin bağlantısı, Ön Kontrol penceresini açar; boşsa yok. */
  precheckLinkLabel?: string
}

export interface TitleText {
  title: string
  text: string
}

export interface FigureItem {
  value: string
  label: string
}

/** Açılış başlığı: her cümle kendi satırında, son cümlenin sonundaki `cutWord` Flare kesimde. */
export interface HeadlineWithCut {
  headlineSentences: string[]
  cutWord: string
}

export interface HeroVideoContent {
  /** Bu dilin filmi; boşsa video düğmesi ve önizleme görünmez. */
  youtubeId: string
  /** Düğmedeki süre, ör. "1:30". */
  durationLabel: string
  buttonLabel: string
  ariaLabel: string
  title: string
  /** Sessiz önizleme sırasında portrenin altındaki satır (önizlemenin 4 saniyesine ait). */
  caption: string
  closeLabel: string
}

export interface HomeContent {
  seo: PageSeoCopy
  opening: {
    /** Etiket parçaları. Mobilde board sadece ilk ve sonu gösteriyor. */
    eyebrowParts: string[]
    /** Başlık, her cümle kendi satırında. */
    headlineSentences: string[]
    /** Başlıkta Flare kesimle gösterilen kelime (homePage.heroHighlightWord). */
    highlightWord: string
    intro: string
    /** Ana buton: Ön Kontrol penceresini açar (homePage.heroPrimaryCta). */
    primaryCtaLabel: string
    /** Altı çizili ikinci bağlantı: randevu penceresini açar (homePage.heroSecondaryCta). */
    secondaryCtaLabel: string
    /** Butonların altındaki küçük mono satır (homePage.heroMicroLine). */
    microLine: string
    portraitAlt: string
    portraitSrc?: string
    /** Telefonda intro yerine görünen kısa metin (Sanity'de boşsa intro). */
    heroTextMobile: string
    /**
     * Butonların altındaki kanıt satırı: kurulan banka sayısı ve vakanın
     * (insha) kullanıcı ve canlıya çıkış rakamları. Sanity'de kapalıysa yok.
     */
    proof?: FigureItem[]
  }
  /** Açılıştaki tanıtım filmi. `youtubeId` boşsa düğme ve önizleme hiç yok. */
  heroVideo: HeroVideoContent
  /** 01 · Paketler: başlık alanı homePage'den, kartlar package belgelerinden. */
  packages: PackagesSectionContent
  work: {
    label: string
    heading: string
    allLinkLabel: string
    featured: {
      slug: string
      label: string
      heading: string
      text: string
      figures: FigureItem[]
      linkLabel: string
      screens: { src: string; alt: string }[]
    }
    rows: { slug: string; name: string; line: string; tags: string }[]
    alsoLabel: string
    also: TitleText[]
  }
  withMe: {
    label: string
    heading: string
    text: string
    points: TitleText[]
    portraitAlt: string
    portraitSrc?: string
  }
  spark: {
    cards: SparkCardContent[]
  }
}

export interface SparkCardContent {
  format: string
  number: string
  title: string
  line: string
  /** Yayında olan bölüm: tarih ve okuma linki. Gelecek bölüm: durum etiketi. */
  date?: string
  linkLabel?: string
  href?: NavHref
  status?: string
}

export interface CaseContent {
  slug: string
  seo: PageSeoCopy
  name: string
  subtitle: string
  /** Pazar / şehir (board: "Germany", "Germany, Austria, UK"). */
  market: string
  tags: string
  /** Sonuç kadranının yanık dilimleri 1..8 (eskiden vakanın hizmetlerinden hesaplanıyordu). */
  slices: readonly number[]
  /** Kart deseni (brand book "Story card"): ilk cümle büyük (lead), gerisi metin. */
  problem: { label: string; lead: string; body: string }
  actions: { label: string; items: string[] }
  delivered: { label: string; lead: string; body: string }
  figures?: FigureItem[]
  proof: FigureItem
  sources: string[]
  /** Sanity'deki ekran görüntüleri (ilk ikisi). Statik kaynakta yok. */
  screens?: SanityImage[]
  /** Belgenin Sanity tarihleri (Article JSON-LD). Statik kaynakta yok. */
  publishedAt?: string
  modifiedAt?: string
}

export interface WorkPageContent {
  seo: PageSeoCopy
  backLabel: string
  label: string
  heading: string
  lead: string
  readLabel: string
  /** Vaka sayfası etiketleri (board CaseInsha). */
  caseLabel: string
  caseBackLabel: string
  sourcesLabel: string
  nextCaseLabel: string
}

export interface AboutContent {
  seo: PageSeoCopy
  backLabel: string
  label: string
  hero: HeadlineWithCut
  /** Story card'lar: ilk cümle büyük (lead), gerisi metin (board About). */
  pair: { label: string; lead: string; body: string }[]
  result: { label: string; lead: string; body: string }
  whyNine: { label: string; text: string }
  portraitAlt: string
  portraitSrc?: string
  /** Açılıştaki kişisel tanıtım filmi (ana sayfadaki fspark9 filminden ayrı). `youtubeId` boşsa düz portre. */
  introVideo: HeroVideoContent
}

/**
 * Henüz yayında olmayan sayı (status: coming). Yayındaki bölümler
 * Sanity'den geliyor (gün sayısı computeDayCount ile hesaplanır, hiç
 * elle yazılmaz); burada sadece listede Stone ve linksiz duran satırlar.
 */
export interface SparkComingIssue {
  number: string
  subject: string
  hook: string
  statusLabel: string
}

export interface SparkFormatContent {
  number: string
  name: string
  /** Bu dildeki slug (the-last-day / son-gun). */
  slug: string
  status: 'live' | 'preparing'
  seo: PageSeoCopy
  description: string
  /** Copy'de sadece The Last Day'in açma linki var. */
  openLabel?: string
  comingIssues: SparkComingIssue[]
  /** Hub'daki "preparing" formatın açma linki yerine gösterdiği satır (board SparkIndex). */
  preparingLine?: string
  allIssuesLabel: string
  daysUnit: string
  /** Format sayfası (Son Gün v3): Ink açılışın tek satırı. */
  line: string
  /** Bölüm listesine kaydıran Flare buton ("Read the episodes"). */
  startLabel?: string
  /** "Nasıl okunur" bölümü; adım yoksa bölüm çıkmaz. */
  howLabel?: string
  howHeading?: string
  howSteps: { title: string; body: string }[]
  episodesLabel: string
  /** Sayfa sonundaki NextStep başlığı; boşsa sitenin başlığı. */
  closeHeading?: string
}

/** Spark tanıtım filmi (dikey, 4:5). `youtubeId` boşsa Spark sayfasında kart ve ana sayfada düğme hiç yok. */
export interface SparkFilmContent {
  /** Bu dilin filmi (youtubeIdTr / youtubeIdEn'den). */
  youtubeId: string
  /** Kartta ve pencerede süre, ör. "0:28". */
  durationLabel: string
  /** Kartta oynat düğmesinin etiketi. */
  buttonLabel: string
  ariaLabel: string
  /** Pencere başlığı: sayfanın alt başlığı. */
  modalTitle: string
  /** Ana sayfadaki Spark bölümünün düğmesi ("Spark nedir? İzleyin"). */
  closeLabel: string
}

/** Spark bülteni (Kit): formlar, ana sayfa bölümü, Spark girişi ve bölüm sonu. "{format}" kodda doldurulur. */
export interface SparkNewsletterContent {
  /** Mail alanının etiketi (ekran okuyucu) ve yer tutucusu. */
  emailLabel: string
  submitLabel: string
  homeHeading: string
  archiveLabel: string
  /** "EN YENİ · {format}" */
  latestLabel: string
  cardLabel: string
  cardHeading: string
  cardText: string
  cardNote: string
  /** Film satırı: "FİLM" (süre kodda eklenir) ve başlık. */
  filmKicker: string
  filmTitle: string
  /** Spark girişinin telefon satırı: "İZLEYİN". */
  watchLabel: string
  /** Spark girişindeki blok etiketi. */
  /** Sabit kutunun küçültülmüş sekmesi: masaüstü, telefon, aria. */
  tabLabel: string
  tabPhoneLabel: string
  tabAriaLabel: string
  quietPrompt: string
  quietLink: string
  quietText: string
  quietButton: string
  /** Spark sayfalarındaki sabit kutu. */
  boxLabel: string
  boxHeading: string
  boxText: string
  boxPhoneLabel: string
  boxMinimiseLabel: string
  /** Menüdeki giriş: masaüstü etiketi, aria ve telefon menüsü satırı. */
  menuLabel: string
  menuAriaLabel: string
  menuPhoneLabel: string
  /** Footer şeridi. */
  footerHeading: string
  footerLabel: string
  /** Sektör raporunun kilitli devamı (kart, şeritler, "zaten üyeyim"). "{email}" kodda doldurulur. */
  gateTitle: string
  gateText: string
  gateEmailLabel: string
  gateButton: string
  gateNote: string
  gateSending: string
  gateErrorInvalid: string
  gateErrorGeneric: string
  gateFreshStrong: string
  gateFreshRest: string
  gateReminderStrong: string
  gateReminderRest: string
  gateResend: string
  gateChange: string
  gateNewEmailLabel: string
  gateUpdate: string
  gateResent: string
  gateChanged: string
  gateConfirmed: string
  gateMemberPrompt: string
  gateMemberButton: string
  gateMemberTitle: string
  gateMemberText: string
  gateMemberNote: string
  gateBackPrompt: string
  gateBackButton: string
  gateClose: string
}

export interface SparkHubContent {
  seo: PageSeoCopy
  bigWord: string
  heading: string
  film: SparkFilmContent
  newsletter: SparkNewsletterContent
  /** Açılıştaki Flare düğme: formatlar bölümüne iner (film kartı varken). */
  exploreLabel: string
  /** Kayan şerit parçaları (copy §5) ve son parçası. */
  tickerItems: string[]
  tickerTail: string
  readLabel: string
  /** Hub'ın geri linki (Home). */
  backLabel: string
  /** Format ve bölüm sayfalarının geri linki ve üst şeridi (Spark). */
  sparkLabel: string
  formatsLabel: string
  /** Canlıya çıkış tarihi belli olana kadar yayın tarihi yer tutucusu. */
  launchDateLabel: string
  formats: SparkFormatContent[]
  /** Bölüm sayfası etiketleri (copy §6b, board Episode). "{x}" yer tutucuları kodda doldurulur. */
  episode: SparkEpisodeLabels
}

/**
 * Yayındaki bir bölüm, bu dildeki ve diğer dildeki slug'larıyla
 * (getSparkEpisodes). `layout` sayfanın şablonunu seçer: Bó hikâye,
 * Nuri karar blokları.
 */
export type SparkEpisodeEntry = SparkEpisodeEntryBase &
  (
    | { layout: 'story'; story: SparkEpisodeStory }
    | { layout: 'decisions'; story: SparkDecisionEpisode }
    | { layout: 'report'; story: SparkReport }
    | { layout: 'dora'; story: SparkDoraReport }
    | { layout: 'psd3'; story: SparkPsd3Report }
    | { layout: 'kyc'; story: SparkKycReport }
    | { layout: 'sme'; story: SparkSmeReport }
    | { layout: 'katilim'; story: SparkKatilimReport }
    | { layout: 'retail'; story: SparkRetailReport }
    | { layout: 'uksme'; story: SparkUkReport }
    | { layout: 'pay'; story: SparkPayReport }
  )

interface SparkEpisodeEntryBase {
  /** Sektör raporunda özetten sonrası bültenle açılır (Studio: "Devamı bültenle açılsın"). */
  gated: boolean
  launchDate: string | null
  closureDate: string | null
  /** "7 years"; boşsa gün sayısı tarihlerden. */
  durationLabel: string | null
  slug: string
  altSlug: string
  formatSlug: string
  altFormatSlug: string
  publishedAt: string | null
  modifiedAt: string | null
  /** Hazır görseller (fotoğraf, uygulama ekranı); sadece Sanity'de, aynada yok. */
  images: SparkEpisodeImage[]
}

/**
 * Bölümün içindeki hazır görsel (sparkEpisode.images). `at` bağlı olduğu
 * yer: hikâyede bölüm id'si ("ch2"), karar bloklarında "d1", "r1", "twist".
 */
export interface SparkEpisodeImage extends SanityImage {
  at: string
  caption: string
  credit: string
  /** Kaynağın adresi (lisans sayfası ya da arşiv kaydı). */
  href?: string
}

/** Bölüm sayfasının ortak etiketleri (Son Gün v3). "{x}" yer tutucuları kodda doldurulur. */
export interface SparkEpisodeLabels {
  /** "{key}" seçilen yolun harfi. */
  yourPickTemplate: string
  roadTemplate: string
  otherRoadsLabel: string
  noteLabel: string
  /** Dar ekran şeridinde "{n}" kartın günü. */
  dayTemplate: string
  /** "{name}" sıradaki bölümün konusu. */
  nextTemplate: string
  /** Dipnot linkinin erişilebilir adı, "{n}" kaynak numarası. */
  footnoteTemplate: string
  /** Bir kaynaktaki iki linkin arası (", and " / " ve "). */
  sourceJoiner: string
}

export interface TextLinkProps {
  href: NavHref
  label: string
  ground?: BrandGround
  className?: string
}

export interface CutHeadlineProps extends HeadlineWithCut {
  className?: string
}

export interface PortraitProps {
  alt: string
  /** Sanity'den yüklenmiş portre; yoksa public/assets/portrait.jpg. */
  src?: string
  /** next/image sizes; boyut kullanan yerden className ile. */
  sizes: string
  priority?: boolean
  className?: string
}

export interface PhonePairProps {
  screens: { src: string; alt: string }[]
  className?: string
}

/** Bir format listesindeki sayı: yayındaki (Sanity) ya da gelecek (statik). */
export interface SparkIssue {
  number: number
  numberLabel: string
  subject: string
  hook: string
  status: 'published' | 'coming'
  /** computeDayCount ile hesaplanır; gelecek sayılarda null. */
  days: number | null
  /** Gün sayısının yerine geçen süre ("7 years"), bölümde yazılıysa. */
  durationLabel?: string
  href?: NavHref
  /** Gelecek sayılarda durum ("Coming next"), yayındakilerde yayın tarihi. */
  statusLabel: string
}

export interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[]
}

// ─────────────────────────────────────────────
// Bileşen props (src/components)
// ─────────────────────────────────────────────

export interface IntroTextProps {
  text: string;
}

export interface NextStepProps {
  content: NextStepContent;
  /** Sadece ana sayfada numaralı etiket (kullanıcı kararı, 24 Eylül 2026). */
  numbered?: boolean;
  /** Sayfaya özel başlık (Son Gün format ve bölüm sayfaları); kesimsiz, daha küçük. */
  heading?: string;
}

export interface NotFoundBlockProps {
  content: NotFoundPage;
  /** Global 404'te sol üstte logo (header yok). */
  top?: ReactNode;
  /** Header'lı sayfada fixed header'ın altından başlamak için. */
  underHeader?: boolean;
}

export interface PageOpeningProps {
  backHref: NavHref;
  backLabel: string;
  label: string;
  heading: string;
  /** `work`: board WorkList (96/48px). */
  variant?: "work";
  children?: ReactNode;
}

export interface StoryCardContent {
  label: string;
  lead?: string;
  body?: string;
  /** Madde listesi (7px Ink kareler, numara yok). */
  items?: string[];
}

export interface PairAndResultProps {
  pair: StoryCardContent[];
  result: StoryCardContent;
  /** Sonuç kartındaki tam kadranın yanık dilimleri. */
  slices: readonly number[];
  /** Kartların altına (ör. kaynak satırı, Why nine). */
  footer?: ReactNode;
  /**
   * Board farkları: vaka sayfasında sonuç kartı 56px aşağıda, bölüm alt
   * boşluğu 96px; About'ta 24px ve 120px.
   */
  variant?: "case" | "about";
}

export interface RingStageProps {
  portraitAlt: string;
  portraitSrc?: string;
  /** Metin sütunu. */
  children: ReactNode;
  /** Metin sütununun üst boşluğu ve aralıkları (board Main: 112px / 32px; About: 120px). */
  textClassName: string;
  /** Mobilde halka bloğunun üst boşluğu (Main 40px, About 32px). */
  ringClassName?: string;
  /** Ana sayfadaki tanıtım filmi; `youtubeId` boşsa ya da yoksa düz portre. */
  video?: HeroVideoContent;
  preview?: HeroPreviewSources;
}

export interface BookingCtaProps {
  className?: string;
  children: ReactNode;
}

export interface BookingOverlayProps {
  calLink: string;
  labels: SiteChrome["booking"];
}

export interface BookingProviderProps {
  children: ReactNode;
}

export interface CalEmbedProps {
  calLink: string;
  // Verilirse, rezervasyon tamamlanınca (Cal'in bookingSuccessfulV2
  // event'i) buraya yönlendirilir. Verilmezse hiç dinleyici kurulmaz —
  // mevcut davranış (Cal'in kendi iframe içi onay ekranı) korunur.
  redirectTo?: string;
  // BookingOverlay.tsx gibi kendi açık/kapalı state'ini tutan çağıranlar
  // için — yönlendirmeden HEMEN önce çağrılır (overlay kapanıp state
  // temizlensin, sonra sayfa değişsin). /book sayfası gibi zaten kendi
  // başına bir sayfa olan çağıranlarda gerekmez.
  onBookingSuccessful?: () => void;
}

export interface FooterProps {
  chrome: SiteChrome;
  newsletter: SparkNewsletterContent;
  locale: Locale;
}

export interface HeaderProps {
  chrome: SiteChrome;
  newsletter: SparkNewsletterContent;
  locale: string;
}

export interface LocaleSwitcherProps {
  locale: string;
  /**
   * `header`: rengini header'ın tonundan alır (koyu: Paper/Dust, açık:
   * Ink/Stone). `ink`: her zaman koyu zemin (mobil menü).
   */
  ground?: "header" | "ink";
}

export interface MobileBookingBarProps {
  label: string;
  /** true: Ön Kontrol penceresini açar (etiket quickCheck.ui.triggerLabel). */
  quickCheck?: boolean;
}

export interface MobileNavProps {
  chrome: SiteChrome;
  newsletter: SparkNewsletterContent;
  locale: string;
}

export interface MarqueeProps {
  className?: string;
  style?: CSSProperties;
  /** Bir tam turun süresi (brief v4 §10: Spark şeridi 40 saniye). */
  loopSeconds?: number;
  children: ReactNode;
}

export interface HomeOpeningProps {
  content: HomeContent["opening"];
  video: HeroVideoContent;
  /** false: Ön Kontrol içeriği yok, ana buton randevu penceresini açar. */
  quickCheck?: boolean;
}

/** Önizleme klibinin dosyaları (sitenin kendi sunucusundan, YouTube'dan değil). */
export interface HeroPreviewSources {
  mp4: string;
  webm: string;
  poster: string;
  /** Verilirse poster <picture> içinde önce AVIF olarak sunulur. */
  posterAvif?: string;
}

export interface HeroVideoButtonProps {
  video: HeroVideoContent;
  preview: HeroPreviewSources;
  /** Portre: sunucuda üretilen next/image, önizleme bunun üstüne biner. */
  children: ReactNode;
}

export interface VideoModalProps {
  /** YouTube kimliği; oynatıcı sadece pencere açıkken oluşturulur. */
  youtubeId: string;
  title: string;
  /** Başlığın üstündeki küçük etiket satırı (ör. "02 · Dört hizmet · 0:30"). */
  eyebrow?: string;
  /** Oynatıcının en boy oranı (genişlik / yükseklik). Varsayılan 16:9. */
  aspect?: number;
  closeLabel: string;
  open: boolean;
  onClose: () => void;
  /** Kapanınca odağın döneceği kontrol (pencereyi açan düğme). */
  returnFocusRef: RefObject<HTMLElement | null>;
}

export interface HomeWorkProps {
  content: HomeContent["work"];
}

export interface SparkCardsProps {
  content: HomeContent["spark"];
  /** Spark filmi; `youtubeId` boşsa film satırı yok. */
  film: SparkFilmContent;
  newsletter: SparkNewsletterContent;
  /** Penceredeki etiket satırının ilk parçası ("Spark"). */
  sparkLabel: string;
  locale: Locale;
}

export interface SparkFilmCardProps {
  film: SparkFilmContent;
  preview: HeroPreviewSources;
  /** Penceredeki etiket satırının ilk parçası ("Spark"). */
  sparkLabel: string;
}

export interface SparkFilmRowProps {
  film: SparkFilmContent;
  newsletter: SparkNewsletterContent;
  /** `strip`: ana sayfa şeridinin satırı. `compact`: Spark girişinin telefon satırı (küçük daire). */
  variant: "strip" | "compact";
  /** Compact için küçük daire posteri. */
  posterSrc?: string;
}

export interface SparkSubscribeProps {
  variant: "card" | "inline-dark" | "quiet";
  locale: Locale;
  content: SparkNewsletterContent;
  className?: string;
  /** `inline-dark` için yükseklik: sabit kutu, telefon şeridi, footer. Verilirse buton her genişlikte Flare. */
  size?: "box" | "footer";
}

export interface NewsletterStripProps {
  newsletter: SparkNewsletterContent;
  locale: Locale;
  id?: string;
  className?: string;
}

/** Kilitli sektör raporu: kart ve şeritlerin metni (hub.newsletter). */
export interface ReportGateInfo {
  newsletter: SparkNewsletterContent;
}

export interface ReportGateProps {
  gate?: ReportGateInfo;
  locale: Locale;
  children: ReactNode;
}

export interface ConfirmReturnProps {
  content: SparkNewsletterContent;
}

export interface NewsletterBoxProps {
  content: SparkNewsletterContent;
  locale: Locale;
}

export interface NewsletterMenuLinkProps {
  variant: "desktop" | "mobile";
  content: SparkNewsletterContent;
  /** Mobil menüde: katman kapansın, sonra kayılsın. */
  onBeforeJump?: () => void;
}

export interface WithMeProps {
  content: HomeContent["withMe"];
}

export interface SparkSubnavProps {
  sparkLabel: string;
  formats: SparkFormatContent[];
  currentSlug: string;
}

export interface SparkEpisodeRowProps {
  /** Soldaki sayı ("Nº 01"). */
  number: string;
  title: string;
  line: string;
  /** Mono satır ("156 days · 24 Sep 2026"); dar ekranda gizli, boşsa yok. */
  meta: string;
  /** Yayındaki bölüm: link ve kare ok. Yoksa Stone, linksiz, oksuz. */
  href?: NavHref;
}

export interface StoryCardFace {
  day: string;
  state: string;
}

export interface StoryCardProps {
  mode: SparkCardMode;
  front: StoryCardFace;
  /** Arka yüz (flipped/closed); açılıştaki kartta yok. */
  back?: StoryCardFace;
  className?: string;
}

export interface StoryProviderProps {
  /** Sırayla her durağın kartı (bölümler ve ara bölüm, sayfadaki sırayla). */
  stops: SparkStoryCard[];
  children: ReactNode;
}

export interface StoryStopProps {
  /** stops dizisindeki sıra. */
  index: number;
  id?: string;
  as?: "section" | "div";
  className?: string;
  children: ReactNode;
}

export interface StoryBarProps {
  dayTemplate: string;
  /** Gün saatli bölümde şeritte küçük kart yok. */
  clock?: SparkEpisodeStory["dayClock"];
}

export interface StoryRailProps {
  /** Varsa kartın yerine gün saati. */
  clock?: SparkEpisodeStory["dayClock"];
}

export interface EpisodeStoryProps {
  story: SparkEpisodeStory;
  images?: SparkEpisodeImage[];
  labels: SparkEpisodeLabels;
  newsletter: SparkNewsletterContent;
  locale: Locale;
  /** Sıradaki sayı yayındaysa bölüm sonundaki satırın linki. */
  nextHref?: NavHref;
}

export interface DecisionEpisodeProps {
  episode: SparkDecisionEpisode;
  images?: SparkEpisodeImage[];
  newsletter: SparkNewsletterContent;
  /** Okur cevabı e-postasının konusu ("Son Gün Nº 02 · Nuri"). */
  answerSubject: string;
  /** Bölümün EN slug'ı ("02-nuri"): çapa id'leri ve okur cevabındaki bölüm. */
  slug: string;
  lang: Locale;
}

export interface EpisodeRulerProps {
  ticks: SparkRulerTick[];
  after: string;
}

export interface ClockProviderProps {
  children: ReactNode;
}

export interface ClockStopProps {
  /** EpisodeClock'a verilen `stops` dizisindeki sıra. */
  index: number;
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

export interface EpisodeClockProps {
  stops: SparkClockStop[];
  rangeLabel: string;
  start: string;
  end: string;
}

export interface ChoiceOptionsProps {
  options: SparkChoiceOption[];
  chosen: string | null;
  onChoose: (key: string) => void;
  /** Grubun erişilebilir adı; `labelledBy` verilirse o kullanılır. */
  groupLabel?: string;
  labelledBy?: string;
}

export interface ChoiceDecisionProps {
  options: SparkChoiceOption[];
  record: string;
  labels: SparkDecisionEpisode["labels"];
  /** "Gerçekte" içeriği, sunucuda render edilir. */
  children: ReactNode;
}

export interface ReaderPollProps {
  poll: SparkReaderPoll;
  episode: string;
  lang: Locale;
  /** Sorunun başlığının id'si (seçenek grubunun adı). */
  questionId: string;
  /** E-posta konusunun başı, her dilde TR ("Son Gün Nº 02 · Nuri"); sonuna " · cevap D". */
  subject: string;
}

export interface BlockSourcesProps {
  label: string;
  sources: SparkSourceLink[];
}

export interface FootnoteTextProps {
  text: string;
  /** "{n}" kaynak numarası (linkin erişilebilir adı). */
  template: string;
}

export interface DecisionTableProps {
  decision: SparkDecision;
  labels: SparkEpisodeLabels;
}

export interface FinalQuestionProps {
  content: SparkEpisodeStory["finalQuestion"];
  newsletter: SparkNewsletterContent;
  locale: Locale;
}

export interface FormatBlockProps {
  format: SparkFormatContent;
  issues: SparkIssue[];
  readLabel: string;
}

export interface IssueRowProps {
  issue: SparkIssue;
  readLabel: string;
  first: boolean;
}

export interface SparkTickerProps {
  items: string[];
}

export interface LegalBlocksProps {
  blocks: LegalBlock[];
}

export interface LegalPageViewProps {
  page: LegalPage;
  legal: SiteChrome["legal"];
  current: NavHref;
}

export interface HomeScrollMemoryProps {
  locale: string;
}

export interface RevealProps {
  className?: string;
  children: ReactNode;
}

export interface EpisodeImagesProps {
  images: SparkEpisodeImage[];
  /** Sadece bu yere bağlı görseller ("ch2", "d1"). */
  at: string;
  className?: string;
}

export interface CasePhonesProps {
  screens: SanityImage[];
  className?: string;
}

export interface CaseRowProps {
  item: CaseContent;
  readLabel: string;
}

export interface CountUpValueProps {
  value: string;
  /** "tr" ise binlik ayraç nokta (65.000), değilse virgül (65,000). */
  locale: string;
  className?: string;
}

export interface MarkerFiguresProps {
  figures: FigureItem[];
  locale: string;
}

/** Kilitli raporun logo ve sembolü (src/components/locked/Wordmark.tsx). */
export interface LockedMarkProps {
  height: number
  className?: string
}

/** Etiket metni; içindeki fspark9 büyük harf dönüşümünden muaf. */
export interface BrandCaseProps {
  text: string
}

/** Büyük rakam, sondaki kelime birimi küçük (src/components/brand/FigureValue.tsx). */
export interface FigureValueProps {
  value: string
}

// ─────────────────────────────────────────────
// Kilitli rapor: Tahsildar (/locked/tahsildar)
// Kaynak: docs/locked/tahsildar-report.html. Metin src/content/locked/
// tahsildar/tr.ts, yapılandırılmış veri data.ts. `html` alanları küçük,
// geliştiricinin yazdığı zengin metin parçaları (strong, b ve
// <span class="src"> kaynak etiketi), kullanıcı girdisi değil.
// ─────────────────────────────────────────────

export type TsdBarTone = "ink" | "flare" | "dust"

export interface TsdBarRow {
  label: string
  value: number
  valueLabel: string
  tone: TsdBarTone
}

/** Yatay çubuklu şekil; çubuk genişliği value / max. */
export interface TsdHBarsProps {
  title: string
  sub: string
  rows: TsdBarRow[]
  max: number
  caption: string
  /** Figür üst boşluğu sıfır (yan metinle aynı hizada). */
  flush?: boolean
}

export interface TsdHundredGridProps {
  title: string
  sub: string
  on: number
  unit: string
  ariaLabel: string
  caption: string
}

export interface TsdStat {
  value: string
  small?: string
  label: string
  src: string
}

export interface TsdStatStripProps {
  items: TsdStat[]
}

export interface TsdDecision {
  lead: string
  text: string
}

export interface TsdDecisionListProps {
  items: TsdDecision[]
}

export interface TsdLever {
  title: string
  text: string
}

/** White kart, 4 px Ink üst çizgi: "Yol haritasının özü" ve "Asıl fırsat". */
export interface TsdResultCardProps {
  variant: "proposal" | "key"
  tag: string
  title: string
  text: string
  aside?: string
  levers?: TsdLever[]
}

export interface TsdCard {
  k: string
  title: string
  html: string
  fz?: boolean
  flow?: string[]
}

export type TsdCardVariant = "legs" | "trio" | "pay" | "wins" | "ctx"

export interface TsdCardGridProps {
  variant: TsdCardVariant
  items: TsdCard[]
  flowSep?: string
}

export interface TsdMatrixCell {
  level: 0 | 2 | 3 | 4
  label: string
  note?: string
}

export interface TsdMatrixRow {
  need: string
  cells: TsdMatrixCell[]
}

/** Son sütun Tahsildar (Flare tonlu). */
export interface TsdCapabilityMatrixProps {
  head: string[]
  rows: TsdMatrixRow[]
}

export interface TsdTableProps {
  head: string[]
  rows: string[][]
}

export interface TsdFact {
  title: string
  html: string
}

export interface TsdFactRowProps {
  items: TsdFact[]
  four?: boolean
}

export interface TsdStep {
  lead: string
  text: string
}

export interface TsdStepListProps {
  items: TsdStep[]
}

export interface TsdRisk {
  cat: string
  title: string
  text: string
}

export interface TsdRiskListProps {
  items: TsdRisk[]
}

export interface TsdNoteProps {
  html: string
  label: string
}

export interface TsdRingSector {
  cat: string
  main: string
  alts: string[]
  title: string
  text: string
  alt: string
}

export interface TsdPartnerRingProps {
  sectors: TsdRingSector[]
  figureTitle: string
  figureSub: string
  ariaLabel: string
  centerTitle: string
  centerSub: string
  /** "{cat}, ana ortak" kalıbındaki ek. */
  detailSuffix: string
  altsLabel: string
}

export interface TsdPhaseColumn {
  heading: string
  items: string[]
}

export interface TsdPhase {
  num: string
  when: string
  left: number
  title: string
  goal: string
  columns: TsdPhaseColumn[]
  exit: string
}

export interface TsdRoadmapProps {
  phases: TsdPhase[]
  ariaLabel: string
  exitLabel: string
}

export interface TsdUseCaseNode {
  id: string
  role: string
  name: string
}

export interface TsdUseCaseStep {
  title: string
  nodes: string[]
  text: string
}

export interface TsdUseCaseStepperProps {
  chain: TsdUseCaseNode[]
  partners: TsdUseCaseNode[]
  steps: TsdUseCaseStep[]
  labels: { prev: string; next: string; restart: string; play: string; stop: string }
}

export interface TsdMeeting {
  phase: number
  live: boolean
  title: string
  who: string
  text: string
}

export interface TsdMeetingFilter {
  key: "all" | "0" | "1" | "2"
  label: string
}

export interface TsdMeetingListProps {
  meetings: TsdMeeting[]
  filters: TsdMeetingFilter[]
  labels: {
    filterAria: string
    countSuffix: string
    phase: string
    live: string
    firstFour: string
  }
}

export type TsdBlock =
  | { type: "h3"; text: string }
  | { type: "prose"; paras: string[]; space?: "md" | "lg" }
  | { type: "small"; html: string }
  | { type: "pull"; text: string }
  | { type: "note"; html: string }
  | { type: "hbars"; figure: TsdHBarsProps }
  | { type: "grid100"; figure: TsdHundredGridProps }
  | { type: "two"; items: TsdBlock[] }
  | { type: "result"; card: TsdResultCardProps }
  | { type: "cards"; grid: TsdCardGridProps }
  | { type: "matrix"; table: TsdCapabilityMatrixProps }
  | { type: "table"; table: TsdTableProps }
  | { type: "facts"; row: TsdFactRowProps }
  | { type: "steps"; items: TsdStep[] }
  | { type: "risks"; items: TsdRisk[] }
  | { type: "ring"; ring: TsdPartnerRingProps }
  | { type: "roadmap"; roadmap: TsdRoadmapProps }
  | { type: "useCase"; useCase: TsdUseCaseStepperProps }
  | { type: "meetings"; meetings: TsdMeetingListProps }

export interface TsdChapter {
  id: string
  nav: string
  eyebrow: string
  title: string
  lede: string
  blocks: TsdBlock[]
}

export interface TsdChainHeroProps {
  nodes: { title: string; sub: string }[]
  bracket: string
  legendGoods: string
  legendMoney: string
}

export interface TsdCutWordProps {
  text: string
}

export interface TsdHero {
  id: string
  eyebrow: string
  titleLead: string
  titleCut: string
  sub: string
  author: string
  authorMeta: string
  chain: TsdChainHeroProps
  stats: TsdStat[]
  summary: {
    eyebrow: string
    title: string
    items: TsdDecision[]
    result: TsdResultCardProps
  }
}

export interface TsdHeroProps {
  hero: TsdHero
}

export interface TsdClosingStageProps {
  id: string
  quote: string
  lede: string
  name: string
  contact: string[]
  method: string
  sourcesLabel: string
  sources: string[]
}

export interface TsdTopBarProps {
  heroId: string
  navLabel: string
  chapters: { id: string; nav: string }[]
}

export interface TahsildarReportContent {
  navLabel: string
  noteLabel: string
  hero: TsdHero
  chapters: TsdChapter[]
  closing: TsdClosingStageProps
}

export interface TahsildarReportProps {
  content: TahsildarReportContent
}

export interface TsdBlockRendererProps {
  block: TsdBlock
  noteLabel: string
}

// Sektör raporu bileşenleri (components/spark/report)
export interface ReportEpisodeProps {
  report: SparkReport
  locale: Locale
  /** Verilirse özetten sonrası bültenle açılır. */
  gate?: ReportGateInfo
  /** "Source {n}" dipnot linkinin erişilebilir adı. */
  footnoteTemplate: string
}

export interface ReportRefsProps {
  text: string
  template: string
}

export interface ReportHeadProps {
  head: ReportHead
  id: string
}

export interface ReportNavProps {
  items: { id: string; label: string }[]
}

export interface ReportCountFigureProps {
  figure: ReportCountFigure
  locale: Locale
}

// Sektör raporu Nº 02 DORA bileşenleri (components/spark/report/dora)
export interface DoraEpisodeProps {
  report: SparkDoraReport
  locale: Locale
  gate?: ReportGateInfo
}

export interface DoraInlineProps {
  text: string
  locale: Locale
}

export interface DoraBlocksProps {
  blocks: DoraBlock[]
  locale: Locale
}

export interface DominoSimProps {
  content: DominoContent
}

export interface DoraPhoneProps {
  phone: DoraPhoneContent
  scene: 0 | 1 | 2
  /** Sahne 3'ün etiketi değişti mi ("Ertelendi"). */
  postponed: boolean
  className?: string
}

export interface DoraStoryProps {
  story: SparkDoraReport['story']
  locale: Locale
}

export interface DoraTimelineProps {
  timeline: SparkDoraReport['origin']['timeline']
}

// Sektör raporu Nº 03 PSD3 bileşenleri (components/spark/report/psd3)
export interface Psd3EpisodeProps {
  report: SparkPsd3Report
  locale: Locale
  gate?: ReportGateInfo
  portraitSrc?: string
  portraitAlt: string
}

export interface Psd3TextProps {
  text: string
  /** "Source {n}" ya da "Kaynak {n}": kaynak linkinin adı. */
  template: string
}

export interface Psd3RefsProps {
  sources: number[]
  template: string
}

export interface Psd3StatusProps {
  status: SparkPsd3Report['status']
  template: string
}

export interface Psd3ChangesProps {
  changes: SparkPsd3Report['changes']
  template: string
}

export interface Psd3FidaProps {
  fida: SparkPsd3Report['fida']
  template: string
}

export interface Psd3StoryProps {
  story: SparkPsd3Report['story']
  template: string
}

export interface Psd3GameProps {
  game: SparkPsd3Report['game']
  template: string
}

export interface Psd3ImpactProps {
  impact: SparkPsd3Report['impact']
  locale: Locale
}

export interface Psd3ModelsProps {
  models: SparkPsd3Report['models']
}

export interface Psd3JourneyProps {
  journey: SparkPsd3Report['uk']['journey']
}

// Sektör raporu Nº 04 KYC ve KYB bileşenleri (components/spark/report/kyc)
export interface KycEpisodeProps {
  report: SparkKycReport
  locale: Locale
  gate?: ReportGateInfo
  portraitSrc?: string
  portraitAlt: string
}

export interface KycMethodsProps {
  rules: SparkKycReport['rules']
  template: string
}

export interface KycMapProps {
  map: SparkKycReport['map']
}

export interface KycStepsProps {
  kyb: SparkKycReport['kyb']
  template: string
}

export interface KycCalculatorProps {
  money: SparkKycReport['money']
  locale: Locale
  template: string
}

export interface KycPhoneProps {
  clock: string
  messages: KycMessage[]
  /** Görünen mesaj sayısı; kalanlar gizli bekler. */
  visible: number
  /** Mesajların React anahtarı (sekme ya da adım değişince yeniden gelsinler). */
  keyPrefix: string
}

export interface KycStoryProps {
  story: SparkKycReport['story']
  template: string
}

export interface KycPathsProps {
  paths: SparkKycReport['uk']['paths']
  template: string
}

// Sektör raporu Nº 09 İngiltere KOBİ bankacılığı bileşenleri (components/spark/report/uk)
export interface UkEpisodeProps {
  report: SparkUkReport
  locale: Locale
  gate?: ReportGateInfo
}

export interface UkHeadProps {
  head: ReportHead
  id: string
  template: string
  ground?: BrandGround
}

export interface UkTextProps {
  text: string
  template: string
}

export interface UkPlayersProps {
  players: SparkUkReport['players']
  template: string
  tone: UkTone
}

export interface UkMapProps {
  map: SparkUkReport['map']
  balance: SparkUkReport['balance']
  locale: Locale
  template: string
}

export interface UkBalanceProps {
  balance: SparkUkReport['balance']
  players: UkMapPlayer[]
  legend: SparkUkReport['map']['legend']
  locale: Locale
  template: string
  tone: UkTone
}

export interface UkBoardProps {
  board: SparkUkReport['board']
  locale: Locale
}

/** Bölümün zemini: kartlar ve tablo başlıkları karşı tonda. */
export type UkTone = 'paper' | 'white'

export interface UkBlocksProps {
  blocks: UkBlock[]
  readingLabel: string
  template: string
  tone: UkTone
}

export interface UkStatsProps {
  items: UkStat[]
  template: string
  ground?: BrandGround
}

export interface UkTableBlockProps {
  block: Extract<UkBlock, { type: 'table' }>
  template: string
  tone: UkTone
}

export interface UkTabsBlockProps {
  block: Extract<UkBlock, { type: 'tabs' }>
  template: string
  tone: UkTone
}

export interface UkAccordionProps {
  items: { title: string; text: string }[]
  template: string
}

export interface UkMoneyBarsProps {
  bars: SparkUkReport['money']['bars']
  title: string
  locale: Locale
}

export interface UkStoryProps {
  story: SparkUkReport['story']
  gapsHref: string
  gapsLabel: string
  template: string
}

export interface UkCalendarProps {
  calendar: SparkUkReport['calendar']
  locale: Locale
  template: string
}

export interface UkPanelProps {
  title: string
  tone: UkTone
  children: ReactNode
}

export interface UkSelectionProviderProps {
  children: ReactNode
}

export interface UkGroupDotProps {
  group: UkGroup
  className?: string
}

// Sektör raporu Nº 05 Almanya KOBİ bankacılığı bileşenleri (components/spark/report/sme)
export interface SmeEpisodeProps {
  report: SparkSmeReport
  locale: Locale
  gate?: ReportGateInfo
}

export interface SmeReadingProps {
  label: string
  text: string
  template: string
  ground?: BrandGround
  className?: string
}

export interface SmeTwinsProps {
  twins: ReportCountFigure[]
  locale: Locale
  template: string
}

export interface SmeMapProps {
  map: SparkSmeReport['map']
  readingLabel: string
  template: string
}

export interface SmeCostProps {
  cost: SparkSmeReport['cost']
  locale: Locale
  template: string
}

export interface SmeStoryProps {
  story: SparkSmeReport['story']
  locale: Locale
  template: string
}

export interface SmeMirrorProps {
  mirror: SparkSmeReport['mirror']
  readingLabel: string
  template: string
  locale: Locale
}

export interface SmeCountsProps {
  figures: ReportCountFigure[]
  locale: Locale
  template: string
}

export interface SmeDepositsProps {
  deposits: SparkSmeReport['deposits']
  template: string
}

export interface SmeLadderProps {
  gap: SparkSmeReport['gap']
  locale: Locale
  template: string
}

export interface SmeMoneyPathProps {
  uk: SparkSmeReport['gap']['uk']
  template: string
}

export interface SmeTimelineProps {
  timeline: SparkSmeReport['timeline']
  readingLabel: string
  template: string
}

export interface DoraDeskProps {
  options: { key: string; text: string }[]
  groupLabel: string
  children: ReactNode
}

export interface PoolSimulatorProps {
  content: SparkReport['simulator']
  locale: Locale
  footnoteTemplate: string
}

export interface TrendChartProps {
  content: SparkReport['market']
  locale: Locale
  footnoteTemplate: string
}

export interface ReportLessonsProps {
  groups: SparkReport['lessons']['groups']
}

// Sektör raporu kilidi: şeritler (components/spark/gate)
export interface GateStripProps {
  content: SparkNewsletterContent;
  email: string;
  onClose: () => void;
}

export interface GateReminderProps extends GateStripProps {
  locale: Locale;
}

export interface GatedContentProps {
  newsletter: SparkNewsletterContent;
  locale: Locale;
  children: ReactNode;
}

export interface GateCardProps {
  content: SparkNewsletterContent;
  locale: Locale;
  onOpened: (email: string, member: boolean) => void;
}

// ---------------------------------------------------------------------------
// Lead sayfası: İngiltere KOBİ bankacılığı raporu PDF'i (/uk-sme, /tr/uk-sme).
// Metin `src/content/uk-sme-lead.ts` (referans HTML'in T.tr / T.en'i, statik).
// ---------------------------------------------------------------------------

export interface LeadStat {
  value: string;
  label: string;
}

export interface LeadGalleryItem {
  /** Görsel anahtarı: /reports/lp-{assetPrefix-}{locale}-{key}.png */
  key: string;
  number: string;
  tag: string;
  heading: string;
  text: string;
  width: number;
  height: number;
  /** Bulanık, aşağı doğru solan görsel ve forma kaydıran düğme. */
  locked?: boolean;
}

export interface LeadFinding {
  number: string;
  heading: string;
  text: string;
}

export interface LeadFormCopy {
  button: string;
  placeholder: string;
  error: string;
  consent: string;
  doneTitle: string;
  doneText: string;
  download: string;
}

export interface LeadPageContent {
  seo: { title: string; description: string; ogTitle: string; ogDescription: string; ogImageAlt: string };
  navCta: string;
  pillA: string;
  pillB: string;
  h1Lead: string;
  h1Flare: string;
  hookBold: string;
  hookRest: string;
  checks: string[];
  facts: LeadStat[];
  cardTitle: string;
  cardText: string;
  form: LeadFormCopy;
  trust: string[];
  band: LeadStat[];
  galleryKicker: string;
  galleryTitle: string;
  galleryText: string;
  gallery: LeadGalleryItem[];
  lockedButton: string;
  findingsKicker: string;
  findingsTitle: string;
  findings: LeadFinding[];
  lockedFindingsLabel: string;
  lockedFindings: string[];
  lockedFindingsButton: string;
  authorKicker: string;
  authorName: string;
  authorInitials: string;
  authorText: string;
  whoKicker: string;
  whoTitle: string;
  who: string[];
  finalTitle: string;
  finalText: string;
  sticky: string;
  /** /reports altındaki PDF dosyasının adı. */
  pdf: string;
  /** Görsel adlarının öneki: "katilim" ise /reports/lp-katilim-{locale}-{key}. Boşsa UK'nin eski adları. */
  assetPrefix?: string;
  /** Kit'e giden `fields[source]` ve analitik olaylarındaki sayfa adı. Boşsa LEAD_SOURCE (UK). */
  source?: string;
  /** PDF ve görseller değişince artar. Boşsa LEAD_ASSET_VERSION. */
  assetVersion?: string;
}

export type LeadFormPlacement = "hero" | "bottom";

export interface LeadFormProps {
  copy: LeadFormCopy;
  placement: LeadFormPlacement;
  locale: Locale;
  source?: string;
  assetVersion?: string;
  pdf: string;
  /** Kart ya da kapanış bloğu: renk ve yerleşim. */
  ground: "paper" | "ink";
}

export interface LeadHeaderProps {
  homeLabel: string;
  brandName: string;
  navCta: string;
  locale: Locale;
}

export interface LeadStickyProps {
  label: string;
}

export interface LeadPageViewProps {
  page: LeadPageContent;
  locale: Locale;
  brandName: string;
  homeLabel: string;
}

// Sektör raporu Nº 07 Türkiye katılım bankacılığı haritası bileşenleri (components/spark/report/katilim)
export interface KatilimEpisodeProps {
  report: SparkKatilimReport
  locale: Locale
  gate?: ReportGateInfo
  portraitSrc?: string
  portraitAlt: string
}

export interface KatilimReadingProps {
  label: string
  text: string
  template: string
}

export interface KatilimCalcTagProps {
  label: string
}

export interface KatilimFiguresProps {
  figures: KatilimCountFigure[]
  locale: Locale
  template: string
  calcLabel?: string
  /** hero: Ink açılıştaki dört sayı · band: Paper bant üstünde üç sayı. */
  variant: 'hero' | 'band'
}

export interface KatilimMapProps {
  map: SparkKatilimReport['map']
  locale: Locale
  calcLabel: string
  template: string
}

export interface KatilimGrowthProps {
  photo: SparkKatilimReport['photo']
  locale: Locale
  template: string
}

export interface KatilimTimelineProps {
  table: SparkKatilimReport['table']
  template: string
}

export interface KatilimClustersProps {
  clusters: SparkKatilimReport['clusters']
  readingLabel: string
  calcLabel: string
  template: string
}

export interface KatilimBuildProps {
  build: SparkKatilimReport['build']
  questionLabel: string
  template: string
}

export interface KatilimBridgeProps {
  bridge: SparkKatilimReport['home']['bridge']
  template: string
}

export interface KatilimStoryProps {
  story: SparkKatilimReport['story']
  questionLabel: string
  template: string
}

export interface KatilimPhoneProps {
  messages: KatilimMessage[]
  visible: number
  keyPrefix: string
}

export interface KatilimOpenProps {
  open: SparkKatilimReport['open']
  template: string
}

// Sektör raporu Nº 10 Almanya'da online ödeme bileşenleri (components/spark/report/pay)
export interface PayEpisodeProps {
  report: SparkPayReport
  locale: Locale
  /** Bu dildeki format slug'ı: kapanıştaki rapor linki aynı formata gider. */
  formatSlug: string
  gate?: ReportGateInfo
  portraitSrc?: string
  portraitAlt: string
}

export interface PayFiguresProps {
  figures: PayFigure[]
  template: string
  variant: 'hero' | 'band'
}

export interface PayBarsProps {
  bars: PayBar[]
  /** Tam genişliğe karşılık gelen değer. */
  max: number
}

export interface PayReachProps {
  reach: SparkPayReport['size']['reach']
}

export interface PayTableProps {
  compare: SparkPayReport['compare']
  template: string
}

export interface PaySwitchProps {
  labels: string[]
  steps: SparkPayReport['how']['steps']
  groupLabel: string
  template: string
}

// Sektör raporu Nº 08 Almanya bireysel bankacılık bileşenleri (components/spark/report/retail)
export interface RetailEpisodeProps {
  report: SparkRetailReport
  locale: Locale
  gate?: ReportGateInfo
  portraitSrc?: string
  portraitAlt: string
}

export interface RetailReadingProps {
  label: string
  text: string
  template: string
  /** 03'ün kutusu: bir kademe büyük, Flare sol çizgi. */
  big?: boolean
  /** Beyaz bantta kart Paper zeminli. */
  onWhite?: boolean
}

export interface RetailFiguresProps {
  figures: RetailFigure[]
  locale: Locale
  template: string
  variant: 'hero' | 'band'
  /** Sekme içindeyse sekme açılana kadar saymaz. */
  active?: boolean
}

export interface RetailTabsProps {
  labels: string[]
  index: number
  idPrefix: string
  setRef: (i: number) => (el: HTMLButtonElement | null) => void
  onSelect: (i: number) => void
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>, i: number) => void
}

export interface RetailMapProps {
  map: SparkRetailReport['map']
  calcLabel: string
  template: string
}

export interface RetailLinesProps {
  photo: SparkRetailReport['photo']
  locale: Locale
  template: string
}

export interface RetailBarsProps {
  bars: SparkRetailReport['war']['bars']
  template: string
}

export interface RetailCalcProps {
  calc: SparkRetailReport['war']['calc']
  locale: Locale
  template: string
}

export interface RetailCampsProps {
  camps: SparkRetailReport['camps']
  campNames: Record<RetailCamp, string>
  readingLabel: string
  template: string
}

export interface RetailLadderProps {
  ladder: SparkRetailReport['camps']['ladder']
  template: string
}

export interface RetailProductsProps {
  products: SparkRetailReport['products']
  locale: Locale
  readingLabel: string
  calcLabel: string
  template: string
}

export interface RetailTimelineProps {
  front: SparkRetailReport['front']
  template: string
}

export interface RetailStoryProps {
  story: SparkRetailReport['story']
  questionLabel: string
  template: string
}

export interface RetailVoiceProps {
  voice: SparkRetailReport['voice']
  template: string
}

export interface RetailOpenProps {
  open: SparkRetailReport['open']
  campNames: Record<RetailCamp, string>
  template: string
}

export interface RetailCampDotProps {
  camp: RetailCamp
  className?: string
}

// ─────────────────────────────────────────────
// Paketler (2026-12-04, v2 2026-12-05): ana sayfanın 01 bölümü. Veri: Sanity
// `package` belgeleri (iki kart) ve homePage (packages* ve retainer* alanları).
// ─────────────────────────────────────────────

/** Kartın renk düzeni: light = Röntgen, flare = Expansion. */
export type PackageTheme = 'light' | 'flare'

/** Paket simgesi: scan = Röntgen, route = Expansion (kartlar); chat = Advisory şeridi. */
export type PackageIcon = 'scan' | 'route' | 'chat'

export interface PackageItem {
  /** Maddenin başındaki kalın kısım (iki nokta dahil), yoksa madde düz. */
  boldPart?: string
  text: string
}

export interface PackageContent {
  order: number
  slug: string
  /** Mono etiket, ör. "01 · BAKIŞ". */
  label: string
  name: string
  /** Vaat: kartın başlığı (h3, v3 2026-12-06). */
  promise: string
  /** Vaatin içinden birebir alınmış, fosforlu kalemle vurgulanan kısım (yoksa vurgu yok). */
  promiseHighlight?: string
  /** "Kime" satırının metni (ön ek homePage'de). */
  audience: string
  items: PackageItem[]
  extraNote?: string
  /** "Size kalan" bloğunun metni (etiketi homePage'de). */
  outcome: string
  ctaLabel: string
  /** Butonun altındaki ikinci seçenek: Ön Kontrol penceresini açan metin bağlantısı (varsa). */
  secondaryCtaLabel?: string
  theme: PackageTheme
  icon: PackageIcon
}

export interface PackagesSectionContent {
  label: string
  title: string
  note: string
  /** "Kime:" */
  audienceLabel: string
  /** "Size kalan" bloğunun mono etiketi ("SİZE KALAN"). */
  outcomeLabel: string
  items: PackageContent[]
  /** Kartların altındaki Advisory şeridi (aylık retainer). */
  retainer: PackageRetainerContent
}

export interface PackageRetainerContent {
  /** Mono etiket, ör. "AYRICA · AYLIK RETAINER". */
  label: string
  /** Paragrafın başındaki kalın ad ("Advisory"). */
  title: string
  /** Paragrafın kalanı, ad ve iki nokta olmadan. */
  text: string
  /** Randevu penceresini açan metin bağlantısı. */
  ctaLabel: string
}

export interface PackageRetainerProps {
  content: PackageRetainerContent
}

export interface PackagesSectionProps {
  content: PackagesSectionContent
}

export interface PackageCardProps {
  pkg: PackageContent
  audienceLabel: string
  outcomeLabel: string
  /** Başka bir kartta ikinci seçenek varsa bu kart da yerini boş tutar (768px+), "Size kalan" blokları aynı hizada kalır. */
  reserveSecondary?: boolean
}

export interface PackageIconProps {
  icon: PackageIcon
  theme: PackageTheme
  /** Kenar uzunluğu (px); kartta 64, şeritte 36. */
  size?: number
}

// ─────────────────────────────────────────────
// Ön Kontrol (2026-12-04): her sayfadan açılan ücretsiz 10 soruluk
// pencere. Veri: Sanity `quickCheck` (tekil).
// ─────────────────────────────────────────────

export type QuickCheckKindKey = 'fintech' | 'bank' | 'company'

export interface QuickCheckArea {
  name: string
  /** "Bu boşluk ne demek" notu (sonuçtaki en zayıf noktalar). */
  note: string
}

export interface QuickCheckQuestion {
  /** Hangi alana ait (0-4). */
  area: number
  text: string
  /** Boşsa varsayılan cevaplar (ui.answerA/B/C). */
  answerA?: string
  answerB?: string
  answerC?: string
  /** Doluysa sonuçta alan notu yerine bu soru notu ve ilk adım. */
  note?: string
  firstStep?: string
}

export interface QuickCheckKind {
  key: QuickCheckKindKey
  title: string
  description: string
  introTitle: string
  /** Tam 5 alan. */
  areas: QuickCheckArea[]
  /** Tam 10 soru. */
  questions: QuickCheckQuestion[]
}

export interface QuickCheckUi {
  /** Ön Kontrol'ü açan düğmelerin etiketi (mobil alt çubuk). */
  triggerLabel: string
  eyebrow: string
  chooseTitle: string
  chooseText: string
  areasIntro: string
  getTitle: string
  getItems: string[]
  introNote: string
  startLabel: string
  changeLabel: string
  /** "{n}" soru numarasıyla değişir. */
  counter: string
  answerA: string
  answerB: string
  answerC: string
  prevLabel: string
  backLabel: string
  weakestTitle: string
  firstStepLabel: string
  emailLabel: string
  emailPlaceholder: string
  sendLabel: string
  consentText: string
  privacyLabel: string
  successText: string
  errorText: string
  resultCta: string
  restartLabel: string
  closeLabel: string
}

export interface QuickCheckContent {
  ui: QuickCheckUi
  kinds: QuickCheckKind[]
  resultLabels: { low: string; mid: string; high: string }
  thresholds: { lowMax: number; midMax: number }
}

export interface QuickCheckProviderProps {
  children: ReactNode
}

export interface QuickCheckModalProps {
  content: QuickCheckContent
  locale: Locale
}

export interface QuickCheckCtaProps {
  className?: string
  children: ReactNode
}

/** Altı çizili metin bağlantısı görünümünde randevu düğmesi (açılıştaki "Görüşme ayarla"). */
export interface BookingTextLinkProps {
  label: string
  ground?: BrandGround
  className?: string
}

/** POST /api/quick-check gövdesi. */
export interface QuickCheckSubmission {
  email: string
  locale: Locale
  kind: QuickCheckKindKey
  total: number
  areaScores: number[]
  weakest: string[]
}
