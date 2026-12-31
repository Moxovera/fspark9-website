import "server-only";

import { defineQuery } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/fetch";
import { formatShortDate } from "@/lib/format";
import { PREVIEW_EPISODES } from "@/sanity/lib/preview";
import type {
  ABOUT_PAGE_QUERYResult,
  PACKAGES_QUERYResult,
  CASES_QUERYResult,
  HOME_PAGE_QUERYResult,
  QUICK_CHECK_QUERYResult,
  SITE_CHROME_QUERYResult,
  SPARK_CARDS_QUERYResult,
  SPARK_EPISODES_QUERYResult,
  SPARK_HUB_QUERYResult,
  WORK_PAGE_QUERYResult,
} from "@/sanity/types";
import type {
  AboutContent,
  CaseContent,
  HomeContent,
  Locale,
  NavHref,
  NextStepContent,
  PackageContent,
  PackageIcon,
  PackageTheme,
  QuickCheckContent,
  QuickCheckKindKey,
  ServiceSlug,
  SiteChrome,
  SparkCardContent,
  SparkCardMode,
  SparkStoryCard,
  SparkDecisionEpisode,
  SparkEpisodeEntry,
  SparkReport,
  SparkReportBody,
  SparkDoraReport,
  SparkDoraReportBody,
  SparkPsd3Report,
  SparkPsd3ReportBody,
  SparkKycReport,
  SparkKycReportBody,
  SparkSmeReport,
  SparkSmeReportBody,
  SparkKatilimReport,
  SparkKatilimReportBody,
  SparkRetailReport,
  SparkRetailReportBody,
  SparkPayReport,
  SparkPayReportBody,
  SparkUkReport,
  SparkUkReportBody,
  SparkEpisodeStory,
  SparkHubContent,
  WorkPageContent,
} from "@/types/content";

/**
 * Sayfa içeriği Sanity'den. Her yükleyici tek sorguyla iki dili birden
 * çekiyor ve `Record<Locale, T>` döndürüyor: sayfalar `content[locale]`
 * ile, eski statik dosyalarla (src/content, artık seed ve drift
 * kaynağı) aynı şekilde okuyor. İki dilli alanlar (`localeString`,
 * `localeText`) `localize()` ile tek dile iniyor; TR boşsa EN.
 *
 * Belgeler seed-v3 ile eksiksiz yazılıyor ve `check:drift` alan alan
 * doğruluyor; tipler bu yüzden alanları dolu kabul ediyor.
 */

type LocaleValue = { _type: "localeString" | "localeText"; en?: string | null; tr?: string | null };

type Localized<T> = T extends LocaleValue
  ? string
  : T extends (infer U)[]
    ? Localized<NonNullable<U>>[]
    : T extends object
      ? { [K in keyof T as K extends "_type" | "_key" ? never : K]-?: Localized<NonNullable<T[K]>> }
      : T;

function isLocaleValue(value: unknown): value is LocaleValue {
  const type = (value as { _type?: unknown } | null)?._type;
  return type === "localeString" || type === "localeText";
}

/** İki dilli değerleri `locale` diline indirir, `_type`/`_key` alanlarını atar. */
export function localize<T>(value: T, locale: Locale): Localized<NonNullable<T>> {
  const walk = (v: unknown): unknown => {
    if (isLocaleValue(v)) return (locale === "tr" ? v.tr || v.en : v.en) ?? "";
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, inner] of Object.entries(v)) {
        if (k === "_type" || k === "_key") continue;
        out[k] = walk(inner);
      }
      return out;
    }
    return v;
  };
  return walk(value) as Localized<NonNullable<T>>;
}

function perLocale<T>(build: (locale: Locale) => T): Record<Locale, T> {
  return { en: build("en"), tr: build("tr") };
}

const pad = (n: number) => `Nº ${String(n).padStart(2, "0")}`;

// ─── Site çerçevesi ───────────────────────────────────────────────

export const SITE_CHROME_QUERY = defineQuery(`{
  "site": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    brandName, homeLabel, packagesLabel, nav, bookLabel,
    menuLabel, menuOpenLabel, menuCloseLabel, footer, booking, nextStep, legal
  }
}`);

export interface ChromeContent {
  chrome: SiteChrome;
  nextStep: NextStepContent;
  calLink: string;
}

export async function getChrome(): Promise<Record<Locale, ChromeContent>> {
  const raw = await sanityFetch<SITE_CHROME_QUERYResult>({
    query: SITE_CHROME_QUERY,
    tags: ["siteSettings"],
  });
  return perLocale((locale) => {
    const { site } = localize(raw, locale);
    const links = (items: { label: string; href: string }[]) =>
      items.map((item) => ({ label: item.label, href: item.href as NavHref }));
    return {
      chrome: {
        brandName: site.brandName,
        homeLabel: site.homeLabel,
        packagesLabel: site.packagesLabel,
        nav: links(site.nav),
        bookLabel: site.bookLabel,
        menuLabel: site.menuLabel,
        menuOpenLabel: site.menuOpenLabel,
        menuCloseLabel: site.menuCloseLabel,
        footer: { ...site.footer, legalLinks: links(site.footer.legalLinks) },
        booking: {
          title: site.booking.title,
          meta: site.booking.meta,
          closeLabel: site.booking.closeLabel,
          poweredBy: site.booking.poweredBy,
        },
        legal: { ...site.legal, tabs: links(site.legal.tabs) },
      },
      nextStep: site.nextStep,
      calLink: site.booking.calLink,
    };
  });
}

// ─── Ana sayfa ─────────────────────────────────────────────────────

export const HOME_PAGE_QUERY = defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
  seo{ title, description },
  opening{
    eyebrowParts, headlineSentences, intro, portraitAlt,
    heroTextMobile, showProof, bankCount, bankCountLabel, proofUsersLabel, proofLiveLabel,
    "portraitUrl": portrait.asset->url,
    "proofFigures": proofCase->figures
  },
  heroHighlightWord, heroPrimaryCta, heroSecondaryCta, heroMicroLine,
  packagesLabel, packagesTitle, packagesNote, packagesAudienceLabel, packagesOutcomeLabel,
  retainerLabel, retainerTitle, retainerText, retainerCta,
  heroVideo,
  work{
    label, heading, allLinkLabel, alsoLabel, also,
    featured{
      label, heading, text, figures, linkLabel,
      "slug": caseStudy->slug,
      "screens": caseStudy->screens[0...2]{ "src": asset->url, alt }
    },
    rows[]{ line, tags, "slug": caseStudy->slug, "name": caseStudy->name }
  },
  withMe{ ..., "portraitUrl": portrait.asset->url },
  spark
}`);

// Ana sayfa 01 · Paketler kartları (sıraya göre).
export const PACKAGES_QUERY = defineQuery(`*[_type == "package"] | order(order asc){
  order, slug, label, name, promise, promiseHighlight, audience, items[]{ boldPart, text }, extraNote, outcome, ctaLabel, secondaryCtaLabel, theme, icon
}`);

// Ana sayfa Spark kartları: bütün yayınlar (format fark etmez) yayın tarihine
// göre yeniden eskiye. İlk kart büyük, kalanlar küçük; slice kart sayısı
// (1 büyük + 2 küçük). Sığmayanlar ana sayfada görünmez, /spark'ta durur.
// Henüz yayında olmayanlar ("coming") tarihsiz olduğu için kartlara girmez.
// Aynı gün yayınlananlarda en son oluşturulan büyük kartta (en yeni yayın
// önde; 2026-10-27: PSD3 raporu Son Gün Nº 05 Xinja'dan sonra).
export const SPARK_CARDS_QUERY = defineQuery(`*[_type == "sparkEpisode"
  && (status == "published" || ($preview && status in ["coming", "draft"] && previewLive == true))]
  | order(coalesce(publishedAt, "9999-12-31") desc, _createdAt desc, format->orderRank asc, number desc)[0...3]{
    number, subject, hook, cardLine, cardLinkLabel, publishedAt,
    "status": select($preview && status in ["coming", "draft"] && previewLive == true => "published", status),
    "episodeSlug": slug,
    "format": format->{ name, singularName, slug, comingLabel }
  }`);

/**
 * Burak kimlikleri Studio'ya girene kadar canlıda video düğmesi ve önizleme
 * yok (açılış filmi, Four services halkasındaki hizmetler videosu ve Spark filmi). Preview ve yerelde (canlıda asla) düğme, önizleme ve pencere test
 * edilebilsin diye boş kimlik yerine açık lisanslı bir test filmi (Blender
 * Foundation, Big Buck Bunny). Sanity'de kimlik varsa o kullanılır.
 * check:drift bunu boş sayar (HERO_VIDEO_PREVIEW_OFF).
 */
const HERO_VIDEO_PREVIEW_ID = PREVIEW_EPISODES && !process.env.HERO_VIDEO_PREVIEW_OFF ? "aqz-KE-bpKQ" : "";

export async function getHome(): Promise<Record<Locale, HomeContent>> {
  const [raw, cards, spark, packageDocs] = await Promise.all([
    sanityFetch<HOME_PAGE_QUERYResult>({ query: HOME_PAGE_QUERY, tags: ["homePage", "caseStudy"] }),
    sanityFetch<SPARK_CARDS_QUERYResult>({
      query: SPARK_CARDS_QUERY,
      params: { preview: PREVIEW_EPISODES },
      tags: ["sparkEpisode", "sparkFormat"],
    }),
    getSparkHub(),
    sanityFetch<PACKAGES_QUERYResult>({ query: PACKAGES_QUERY, tags: ["package"] }),
  ]);
  return perLocale((locale) => {
    const page = localize(raw, locale);
    const packageItems: PackageContent[] = localize(packageDocs, locale).map((p) => ({
      order: p.order ?? 0,
      slug: p.slug ?? "",
      label: p.label ?? "",
      name: p.name ?? "",
      promise: p.promise ?? "",
      ...(p.promiseHighlight ? { promiseHighlight: p.promiseHighlight } : {}),
      audience: p.audience ?? "",
      items: (p.items ?? []).map((item) => ({ ...(item.boldPart ? { boldPart: item.boldPart } : {}), text: item.text ?? "" })),
      ...(p.extraNote ? { extraNote: p.extraNote } : {}),
      outcome: p.outcome ?? "",
      ctaLabel: p.ctaLabel ?? "",
      ...(p.secondaryCtaLabel ? { secondaryCtaLabel: p.secondaryCtaLabel } : {}),
      theme: (p.theme ?? "light") as PackageTheme,
      icon: (p.icon ?? "scan") as PackageIcon,
    }));
    const sparkCards: SparkCardContent[] = cards.map((card) => {
      const c = localize(card, locale);
      const base = {
        format: c.format.singularName || c.format.name,
        number: pad(c.number),
        title: c.subject,
        line: c.cardLine || c.hook,
      };
      if (c.status !== "published") return { ...base, status: c.format.comingLabel };
      return {
        ...base,
        date: c.publishedAt ? formatShortDate(c.publishedAt, locale) : spark[locale].launchDateLabel,
        linkLabel: c.cardLinkLabel || page.spark.cardLinkLabel,
        href: {
          pathname: "/spark/[formatSlug]/[episodeSlug]",
          params: { formatSlug: c.format.slug[locale].current, episodeSlug: c.episodeSlug[locale].current },
        },
      };
    });
    const {
      portraitUrl: openingPortrait,
      proofFigures,
      showProof,
      bankCount,
      bankCountLabel,
      proofUsersLabel,
      proofLiveLabel,
      heroTextMobile,
      ...opening
    } = page.opening;
    // Kanıt satırı: kurulan banka sayısı ana sayfadan, kullanıcı ve canlıya
    // çıkış rakamları vakanın (insha) Figures listesinin 2. ve 3. rakamından.
    const [, users, live] = proofFigures ?? [];
    const proof =
      showProof && bankCount && users && live
        ? [
            { value: bankCount, label: bankCountLabel },
            { value: users.value, label: proofUsersLabel },
            { value: live.value, label: proofLiveLabel },
          ]
        : undefined;
    const hv = page.heroVideo;
    const { portraitUrl: withMePortrait, ...withMe } = page.withMe;
    return {
      seo: page.seo,
      opening: {
        eyebrowParts: opening.eyebrowParts,
        headlineSentences: opening.headlineSentences,
        highlightWord: page.heroHighlightWord ?? "",
        intro: opening.intro,
        primaryCtaLabel: page.heroPrimaryCta ?? "",
        secondaryCtaLabel: page.heroSecondaryCta ?? "",
        microLine: page.heroMicroLine ?? "",
        portraitAlt: opening.portraitAlt,
        portraitSrc: openingPortrait || undefined,
        heroTextMobile: heroTextMobile || opening.intro,
        proof,
      },
      heroVideo: {
        youtubeId: ((locale === "tr" ? raw?.heroVideo?.youtubeIdTr : raw?.heroVideo?.youtubeIdEn) ?? "").trim() || HERO_VIDEO_PREVIEW_ID,
        durationLabel: hv?.durationLabel ?? "",
        buttonLabel: hv?.buttonLabel ?? "",
        ariaLabel: hv?.ariaLabel ?? "",
        title: hv?.title ?? "",
        caption: hv?.caption ?? "",
        closeLabel: hv?.closeLabel ?? "",
      },
      packages: {
        label: page.packagesLabel ?? "",
        title: page.packagesTitle ?? "",
        note: page.packagesNote ?? "",
        audienceLabel: page.packagesAudienceLabel ?? "",
        outcomeLabel: page.packagesOutcomeLabel ?? "",
        items: packageItems,
        retainer: {
          label: page.retainerLabel ?? "",
          title: page.retainerTitle ?? "",
          text: page.retainerText ?? "",
          ctaLabel: page.retainerCta ?? "",
        },
      },
      work: {
        ...page.work,
        featured: {
          ...page.work.featured,
          screens: page.work.featured.screens.map((s) => ({ src: s.src, alt: s.alt ?? "" })),
        },
      },
      withMe: { ...withMe, portraitSrc: withMePortrait || undefined },
      spark: {
        cards: sparkCards,
      },
    };
  });
}

// ─── İşler ─────────────────────────────────────────────────────────

export const WORK_PAGE_QUERY = defineQuery(`*[_type == "workPage" && _id == "workPage"][0]{
  seo{ title, description }, backLabel, label, heading, lead, readLabel,
  caseLabel, caseBackLabel, sourcesLabel, nextCaseLabel
}`);

export const CASES_QUERY = defineQuery(`*[_type == "caseStudy"] | order(order asc){
  slug, seo{ title, description }, name, subtitle, market, tags,
  "publishedAt": _createdAt, "modifiedAt": _updatedAt,
  slices,
  problem, actions, delivered, figures, proof, sources,
  "screens": screens[0...2]{ "url": asset->url, alt, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }
}`);

export async function getWorkPage(): Promise<Record<Locale, WorkPageContent>> {
  const raw = await sanityFetch<WORK_PAGE_QUERYResult>({ query: WORK_PAGE_QUERY, tags: ["workPage"] });
  return perLocale((locale) => localize(raw, locale));
}

export async function getCases(): Promise<Record<Locale, CaseContent[]>> {
  const raw = await sanityFetch<CASES_QUERYResult>({ query: CASES_QUERY, tags: ["caseStudy"] });
  return perLocale((locale) =>
    localize(raw, locale).map((item) => ({
      ...item,
      slices: item.slices ?? [],
      ...(item.figures.length ? { figures: item.figures } : { figures: undefined }),
      sources: item.sources ?? [],
      screens: item.screens.map((s) => ({ url: s.url, alt: s.alt ?? "", width: s.width, height: s.height })),
    })),
  );
}

// ─── Hakkımda ──────────────────────────────────────────────────────

export const ABOUT_PAGE_QUERY = defineQuery(`*[_type == "aboutPage" && _id == "aboutPage"][0]{
  seo{ title, description }, backLabel, label, hero, pair, result, whyNine, portraitAlt,
  "portraitUrl": portrait.asset->url,
  introVideo
}`);

export async function getAbout(): Promise<Record<Locale, AboutContent>> {
  const raw = await sanityFetch<ABOUT_PAGE_QUERYResult>({ query: ABOUT_PAGE_QUERY, tags: ["aboutPage"] });
  return perLocale((locale) => {
    const { portraitUrl, introVideo: iv, ...page } = localize(raw, locale);
    return {
      ...page,
      portraitSrc: portraitUrl || undefined,
      introVideo: {
        youtubeId: ((locale === "tr" ? raw?.introVideo?.youtubeIdTr : raw?.introVideo?.youtubeIdEn) ?? "").trim() || HERO_VIDEO_PREVIEW_ID,
        durationLabel: iv?.durationLabel ?? "",
        buttonLabel: iv?.buttonLabel ?? "",
        ariaLabel: iv?.ariaLabel ?? "",
        title: iv?.title ?? "",
        caption: iv?.caption ?? "",
        closeLabel: iv?.closeLabel ?? "",
      },
    };
  });
}

// ─── Spark ─────────────────────────────────────────────────────────

export const SPARK_HUB_QUERY = defineQuery(`{
  "section": *[_type == "sparkSection" && _id == "sparkSection"][0]{
    seo{ title, description }, bigWord, heading, tickerItems, tickerTail, readLabel,
    backLabel, sparkLabel, formatsLabel, exploreLabel, launchDateLabel,
    sparkFilm, newsletter,
    episode{ yourPickTemplate, roadTemplate, otherRoadsLabel, noteLabel, dayTemplate, nextTemplate, footnoteTemplate, sourceJoiner }
  },
  "formats": *[_type == "sparkFormat" && status != "archived"] | order(orderRank asc){
    number, name, slug, status, seo{ title, description }, description, openLabel, preparingLine,
    comingLabel, allIssuesLabel, daysUnit, line, startLabel, howLabel, howHeading,
    "howSteps": coalesce(howSteps[]{ title, body }, []), episodesLabel, closeHeading,
    "coming": *[_type == "sparkEpisode" && references(^._id) && status == "coming"
      && !($preview && previewLive == true)] | order(number asc){
      number, subject, hook
    }
  }
}`);

export async function getSparkHub(): Promise<Record<Locale, SparkHubContent>> {
  const raw = await sanityFetch<SPARK_HUB_QUERYResult>({
    query: SPARK_HUB_QUERY,
    params: { preview: PREVIEW_EPISODES },
    tags: ["sparkSection", "sparkFormat", "sparkEpisode"],
  });
  return perLocale((locale) => {
    const { section, formats } = localize(raw, locale);
    const { sparkFilm, newsletter: nl, ...rest } = section;
    return {
      ...rest,
      newsletter: {
        emailLabel: nl?.emailLabel ?? "",
        submitLabel: nl?.submitLabel ?? "",
        homeHeading: nl?.homeHeading ?? "",
        archiveLabel: nl?.archiveLabel ?? "",
        latestLabel: nl?.latestLabel ?? "",
        cardLabel: nl?.cardLabel ?? "",
        cardHeading: nl?.cardHeading ?? "",
        cardText: nl?.cardText ?? "",
        cardNote: nl?.cardNote ?? "",
        filmKicker: nl?.filmKicker ?? "",
        filmTitle: nl?.filmTitle ?? "",
        watchLabel: nl?.watchLabel ?? "",
        tabLabel: nl?.tabLabel ?? "",
        tabPhoneLabel: nl?.tabPhoneLabel ?? "",
        tabAriaLabel: nl?.tabAriaLabel ?? "",
        quietPrompt: nl?.quietPrompt ?? "",
        quietLink: nl?.quietLink ?? "",
        quietText: nl?.quietText ?? "",
        quietButton: nl?.quietButton ?? "",
        boxLabel: nl?.boxLabel ?? "",
        boxHeading: nl?.boxHeading ?? "",
        boxText: nl?.boxText ?? "",
        boxPhoneLabel: nl?.boxPhoneLabel ?? "",
        boxMinimiseLabel: nl?.boxMinimiseLabel ?? "",
        menuLabel: nl?.menuLabel ?? "",
        menuAriaLabel: nl?.menuAriaLabel ?? "",
        menuPhoneLabel: nl?.menuPhoneLabel ?? "",
        footerHeading: nl?.footerHeading ?? "",
        footerLabel: nl?.footerLabel ?? "",
        gateTitle: nl?.gateTitle ?? "",
        gateText: nl?.gateText ?? "",
        gateEmailLabel: nl?.gateEmailLabel ?? "",
        gateButton: nl?.gateButton ?? "",
        gateNote: nl?.gateNote ?? "",
        gateSending: nl?.gateSending ?? "",
        gateErrorInvalid: nl?.gateErrorInvalid ?? "",
        gateErrorGeneric: nl?.gateErrorGeneric ?? "",
        gateFreshStrong: nl?.gateFreshStrong ?? "",
        gateFreshRest: nl?.gateFreshRest ?? "",
        gateReminderStrong: nl?.gateReminderStrong ?? "",
        gateReminderRest: nl?.gateReminderRest ?? "",
        gateResend: nl?.gateResend ?? "",
        gateChange: nl?.gateChange ?? "",
        gateNewEmailLabel: nl?.gateNewEmailLabel ?? "",
        gateUpdate: nl?.gateUpdate ?? "",
        gateResent: nl?.gateResent ?? "",
        gateChanged: nl?.gateChanged ?? "",
        gateConfirmed: nl?.gateConfirmed ?? "",
        gateMemberPrompt: nl?.gateMemberPrompt ?? "",
        gateMemberButton: nl?.gateMemberButton ?? "",
        gateMemberTitle: nl?.gateMemberTitle ?? "",
        gateMemberText: nl?.gateMemberText ?? "",
        gateMemberNote: nl?.gateMemberNote ?? "",
        gateBackPrompt: nl?.gateBackPrompt ?? "",
        gateBackButton: nl?.gateBackButton ?? "",
        gateClose: nl?.gateClose ?? "",
      },
      film: {
        youtubeId: ((locale === "tr" ? raw.section?.sparkFilm?.youtubeIdTr : raw.section?.sparkFilm?.youtubeIdEn) ?? "").trim() || HERO_VIDEO_PREVIEW_ID,
        durationLabel: sparkFilm?.durationLabel ?? "",
        buttonLabel: sparkFilm?.buttonLabel ?? "",
        ariaLabel: sparkFilm?.ariaLabel ?? "",
        modalTitle: sparkFilm?.modalTitle ?? "",
        closeLabel: sparkFilm?.closeLabel ?? "",
      },
      formats: formats.map(
        ({ coming, comingLabel, slug, number, status, openLabel, preparingLine, startLabel, howLabel, howHeading, closeHeading, ...format }) => ({
        ...format,
        number: String(number).padStart(2, "0"),
        slug: slug[locale].current,
        status: status === "preparing" ? "preparing" : "live",
        ...(openLabel ? { openLabel } : {}),
        ...(preparingLine ? { preparingLine } : {}),
        ...(startLabel ? { startLabel } : {}),
        ...(howLabel ? { howLabel } : {}),
        ...(howHeading ? { howHeading } : {}),
        ...(closeHeading ? { closeHeading } : {}),
        comingIssues: coming.map((issue) => ({
          number: pad(issue.number),
          subject: issue.subject,
          hook: issue.hook,
          statusLabel: comingLabel,
        })),
      })),
    };
  });
}

// Son Gün v3 bölüm hikâyesi. Tek sorgu, iki dil, yayındaki bütün bölümler;
// sayfa, metadata ve generateStaticParams aynı sonucu kullanıyor.
export const SPARK_EPISODES_QUERY = defineQuery(`*[_type == "sparkEpisode"
  && (status == "published" || ($preview && status in ["coming", "draft"] && previewLive == true))
  && defined(slug.en.current) && defined(slug.tr.current)] | order(number asc){
    number, subject, hook, seo{ title, description }, publishedAt, lastCheckedAt, _updatedAt, layout,
    launchDate, closureDate, durationLabel, gated,
    "slug": slug, "formatSlug": format->slug,
    hero, dayClock, interlude, lastDay, finalQuestion, next, sourcesLabel, correctionLine, closeHeading,
    "note": note{ label, "paragraphs": coalesce(paragraphs, []) },
    "chapters": coalesce(chapters[]{ id, label, title, lead, "paragraphs": coalesce(paragraphs, []), card, decision }, []),
    "lessons": coalesce(lessons[]{ heading, body }, []),
    "sources": coalesce(sources[]{ n, "links": coalesce(links[]{ label, href }, []) }, []),
    opening, standfirst, provenance, clock, intro, labels, view, service, reportBody, cardLinkLabel,
    "ruler": ruler{ after, "ticks": coalesce(ticks[]{ date, label, caption }, []) },
    "images": coalesce(images[defined(image.asset)]{
      at, alt, caption, credit, href,
      "url": image.asset->url,
      "width": image.asset->metadata.dimensions.width,
      "height": image.asset->metadata.dimensions.height,
      "lqip": image.asset->metadata.lqip
    }, []),
    "decisions": coalesce(decisions[]{
      date, when, label, title, record,
      "paragraphs": coalesce(paragraphs, []), "reveal": coalesce(reveal, []),
      "options": coalesce(options[]{ key, text }, []),
      "sources": coalesce(sources[]{ label, href }, [])
    }, []),
    "records": coalesce(records[]{
      date, when, label, "paragraphs": coalesce(paragraphs, []), "sources": coalesce(sources[]{ label, href }, [])
    }, []),
    "twist": twist{
      ..., "paragraphs": coalesce(paragraphs, []), "options": coalesce(options[]{ key, text }, [])
    }
  }`);

export async function getSparkEpisodes(): Promise<Record<Locale, SparkEpisodeEntry[]>> {
  const raw = await sanityFetch<SPARK_EPISODES_QUERYResult>({
    query: SPARK_EPISODES_QUERY,
    params: { preview: PREVIEW_EPISODES },
    tags: ["sparkEpisode", "sparkFormat"],
  });
  return perLocale((locale) =>
    raw.flatMap((doc): SparkEpisodeEntry[] => {
      const other: Locale = locale === "tr" ? "en" : "tr";
      const { slug, formatSlug, publishedAt, lastCheckedAt, _updatedAt, launchDate, closureDate, durationLabel, images, ...rest } = doc;
      if (!formatSlug || !slug) return [];
      const base = {
        slug: slug[locale].current,
        altSlug: slug[other].current,
        formatSlug: formatSlug[locale].current,
        altFormatSlug: formatSlug[other].current,
        publishedAt,
        gated: doc.gated === true,
        modifiedAt: lastCheckedAt ?? _updatedAt,
        launchDate,
        closureDate,
        durationLabel: localize(durationLabel, locale) || null,
        images: localize(images, locale).map(({ at, url, width, height, lqip, alt, caption, credit, href }) => ({
          at: at ?? "",
          url: url ?? "",
          width: width ?? 0,
          height: height ?? 0,
          ...optional("lqip", lqip),
          alt: alt ?? "",
          caption: caption ?? "",
          credit: credit ?? "",
          ...optional("href", href),
        })),
      };
      if (rest.layout === "decisions") return [{ ...base, layout: "decisions", story: toDecisionEpisode(rest, locale) }];
      if (rest.layout === "report") {
        const report = toReport(rest, locale);
        return report ? [{ ...base, layout: "report", story: report }] : [];
      }
      if (rest.layout === "dora") {
        const dora = toDora(rest, locale);
        return dora ? [{ ...base, layout: "dora", story: dora }] : [];
      }
      if (rest.layout === "psd3") {
        const psd3 = toPsd3(rest, locale);
        return psd3 ? [{ ...base, layout: "psd3", story: psd3 }] : [];
      }
      if (rest.layout === "kyc") {
        const kyc = toKyc(rest, locale);
        return kyc ? [{ ...base, layout: "kyc", story: kyc }] : [];
      }
      if (rest.layout === "sme") {
        const sme = toSme(rest, locale);
        return sme ? [{ ...base, layout: "sme", story: sme }] : [];
      }
      if (rest.layout === "katilim") {
        const katilim = toKatilim(rest, locale);
        return katilim ? [{ ...base, layout: "katilim", story: katilim }] : [];
      }
      if (rest.layout === "retail") {
        const retail = toRetail(rest, locale);
        return retail ? [{ ...base, layout: "retail", story: retail }] : [];
      }
      if (rest.layout === "uksme") {
        const uk = toUk(rest, locale);
        return uk ? [{ ...base, layout: "uksme", story: uk }] : [];
      }
      if (rest.layout === "pay") {
        const pay = toPay(rest, locale);
        return pay ? [{ ...base, layout: "pay", story: pay }] : [];
      }
      return [{ ...base, layout: "story", story: toStory(rest, locale) }];
    }),
  );
}

type EpisodeDoc = Omit<
  SPARK_EPISODES_QUERYResult[number],
  "slug" | "formatSlug" | "publishedAt" | "lastCheckedAt" | "_updatedAt" | "launchDate" | "closureDate" | "durationLabel" | "images"
>;

/** Bó'da olmayan isteğe bağlı alanlar (Fidor) sonuçta hiç yer almasın, null da değil. */
function optional<K extends string, V>(key: K, value: V | null | undefined): Partial<Record<K, V>> {
  return value === null || value === undefined || value === "" ? {} : ({ [key]: value } as Record<K, V>);
}

function toCard(card: Localized<NonNullable<EpisodeDoc["interlude"]>>["card"]): SparkStoryCard {
  const { progress, barDay, ...rest } = card;
  return { ...rest, mode: toCardMode(card.mode), ...optional("progress", progress), ...optional("barDay", barDay) };
}

function toStory(doc: EpisodeDoc, locale: Locale): SparkEpisodeStory {
  const e = localize(doc, locale);
  const { figure, figureLabel, ...hero } = e.hero;
  return {
    number: e.number,
    subject: e.subject,
    hook: e.hook,
    seo: e.seo,
    hero: { ...hero, ...optional("figure", figure), ...optional("figureLabel", figureLabel) },
    ...optional("dayClock", e.dayClock),
    chapters: e.chapters.map(({ decision, card, ...chapter }) => ({
      ...chapter,
      card: toCard(card),
      ...(decision
        ? {
            decision: {
              ...decision,
              body: decision.body ?? [],
              services: (decision.services ?? []).map((tag) => ({ name: tag.name, service: tag.service as ServiceSlug })),
            },
          }
        : {}),
    })),
    ...optional("interlude", e.interlude ? { ...e.interlude, card: toCard(e.interlude.card) } : null),
    lessons: e.lessons,
    ...optional("note", e.note),
    ...optional("lastDay", e.lastDay),
    finalQuestion: {
      ...(({ lead, ...rest }) => ({ ...rest, ...optional("lead", lead) }))(e.finalQuestion),
      options: (e.finalQuestion.options ?? []).map((option) => ({ ...option, service: option.service as ServiceSlug })),
    },
    ...optional("next", e.next),
    sourcesLabel: e.sourcesLabel,
    sources: e.sources,
    correctionLine: e.correctionLine,
    closeHeading: e.closeHeading,
  };
}

function toDecisionEpisode(doc: EpisodeDoc, locale: Locale): SparkDecisionEpisode {
  const e = localize(doc, locale);
  const { date, when, label, paragraphs, question, options, freeKey, sourceHref, ...poll } = e.twist;
  return {
    number: e.number,
    subject: e.subject,
    hook: e.hook,
    seo: e.seo,
    opening: e.opening,
    ruler: e.ruler,
    standfirst: e.standfirst,
    provenance: e.provenance,
    clock: e.clock,
    intro: e.intro,
    labels: e.labels,
    decisions: e.decisions,
    records: e.records,
    twist: {
      date,
      when,
      label,
      paragraphs,
      sources: [],
      poll: { question, options, freeKey, sourceHref, ...poll },
    },
    view: { ...e.view, paragraphs: e.view.paragraphs ?? [] },
    service: { ...e.service, service: e.service.service as ServiceSlug },
  };
}

/** Sektör raporu: gövde dil başına JSON, sayı, konu, kanca ve SEO belgenin alanlarından. */
function toReport(doc: EpisodeDoc, locale: Locale): SparkReport | null {
  const raw = doc.reportBody?.[locale];
  if (!raw) return null;
  const { number, subject, hook, seo } = localize(doc, locale);
  return { number, subject, hook, seo, ...(JSON.parse(raw) as SparkReportBody) };
}

/**
 * Sektör raporu Nº 03 PSD3, PSR ve FiDA: Bauspar ve DORA gibi dil başına
 * JSON (`reportBody`), şekli SparkPsd3Report. Ana sayfa kartının link
 * etiketi belgenin `cardLinkLabel` alanında.
 */
function toPsd3(doc: EpisodeDoc, locale: Locale): SparkPsd3Report | null {
  const raw = doc.reportBody?.[locale];
  if (!raw) return null;
  const { number, subject, hook, seo, cardLinkLabel } = localize(doc, locale);
  return { number, subject, hook, seo, cardLinkLabel: cardLinkLabel ?? "", ...(JSON.parse(raw) as SparkPsd3ReportBody) };
}

/** Sektör raporu Nº 04 KYC ve KYB: PSD3 gibi dil başına JSON (`reportBody`), şekli SparkKycReport. */
function toKyc(doc: EpisodeDoc, locale: Locale): SparkKycReport | null {
  const raw = doc.reportBody?.[locale];
  if (!raw) return null;
  const { number, subject, hook, seo, cardLinkLabel } = localize(doc, locale);
  return { number, subject, hook, seo, cardLinkLabel: cardLinkLabel ?? "", ...(JSON.parse(raw) as SparkKycReportBody) };
}

/** Sektör raporu Nº 05 Almanya KOBİ bankacılığı: PSD3 gibi dil başına JSON (`reportBody`), şekli SparkSmeReport. */
function toSme(doc: EpisodeDoc, locale: Locale): SparkSmeReport | null {
  const raw = doc.reportBody?.[locale];
  if (!raw) return null;
  const { number, subject, hook, seo, cardLinkLabel } = localize(doc, locale);
  return { number, subject, hook, seo, cardLinkLabel: cardLinkLabel ?? "", ...(JSON.parse(raw) as SparkSmeReportBody) };
}

/** Sektör raporu Nº 07 Türkiye katılım bankacılığı haritası: PSD3 gibi dil başına JSON (`reportBody`), şekli SparkKatilimReport. */
function toKatilim(doc: EpisodeDoc, locale: Locale): SparkKatilimReport | null {
  const raw = doc.reportBody?.[locale];
  if (!raw) return null;
  const { number, subject, hook, seo, cardLinkLabel } = localize(doc, locale);
  return { number, subject, hook, seo, cardLinkLabel: cardLinkLabel ?? "", ...(JSON.parse(raw) as SparkKatilimReportBody) };
}

/** Sektör raporu Nº 08 Almanya bireysel bankacılık: PSD3 gibi dil başına JSON (`reportBody`), şekli SparkRetailReport. */
function toRetail(doc: EpisodeDoc, locale: Locale): SparkRetailReport | null {
  const raw = doc.reportBody?.[locale];
  if (!raw) return null;
  const { number, subject, hook, seo, cardLinkLabel } = localize(doc, locale);
  return { number, subject, hook, seo, cardLinkLabel: cardLinkLabel ?? "", ...(JSON.parse(raw) as SparkRetailReportBody) };
}

/** Sektör raporu Nº 09 İngiltere KOBİ bankacılığı: Nº 05 gibi dil başına JSON (`reportBody`), şekli SparkUkReport. */
function toUk(doc: EpisodeDoc, locale: Locale): SparkUkReport | null {
  const raw = doc.reportBody?.[locale];
  if (!raw) return null;
  const { number, subject, hook, seo, cardLinkLabel } = localize(doc, locale);
  return { number, subject, hook, seo, cardLinkLabel: cardLinkLabel ?? "", ...(JSON.parse(raw) as SparkUkReportBody) };
}

/** Sektör raporu Nº 10 Almanya'da online ödeme: Nº 08 gibi dil başına JSON (`reportBody`), şekli SparkPayReport. */
function toPay(doc: EpisodeDoc, locale: Locale): SparkPayReport | null {
  const raw = doc.reportBody?.[locale];
  if (!raw) return null;
  const { number, subject, hook, seo, cardLinkLabel } = localize(doc, locale);
  return { number, subject, hook, seo, cardLinkLabel: cardLinkLabel ?? "", ...(JSON.parse(raw) as SparkPayReportBody) };
}

/** Sektör raporu Nº 02 DORA: Bauspar gibi dil başına JSON (`reportBody`), şekli SparkDoraReport. */
function toDora(doc: EpisodeDoc, locale: Locale): SparkDoraReport | null {
  const raw = doc.reportBody?.[locale];
  if (!raw) return null;
  const { number, subject, hook, seo } = localize(doc, locale);
  return { number, subject, hook, seo, ...(JSON.parse(raw) as SparkDoraReportBody) };
}

function toCardMode(mode: string): SparkCardMode {
  return mode === "draft" || mode === "flipped" || mode === "closed" ? mode : "live";
}

// ─── Ön Kontrol ────────────────────────────────────────────────────

export const QUICK_CHECK_QUERY = defineQuery(`*[_type == "quickCheck" && _id == "quickCheck"][0]{
  ui,
  kinds[]{ key, title, description, introTitle, areas[]{ name, note }, questions[]{ area, text, answerA, answerB, answerC, note, firstStep } },
  resultLabels,
  thresholds
}`);

/**
 * Ön Kontrol penceresinin içeriği. Belge yoksa (deploy ile seed arası) null:
 * pencere ve onu açan düğmeler hiç çizilmez.
 */
export async function getQuickCheck(): Promise<Record<Locale, QuickCheckContent | null>> {
  const raw = await sanityFetch<QUICK_CHECK_QUERYResult>({ query: QUICK_CHECK_QUERY, tags: ["quickCheck"] });
  return perLocale((locale) => {
    if (!raw?.ui || !raw.kinds?.length) return null;
    const doc = localize(raw, locale);
    const opt = (value: string | null | undefined) => (value ? value : undefined);
    return {
      ui: {
        triggerLabel: doc.ui.triggerLabel ?? "",
        eyebrow: doc.ui.eyebrow ?? "",
        chooseTitle: doc.ui.chooseTitle ?? "",
        chooseText: doc.ui.chooseText ?? "",
        areasIntro: doc.ui.areasIntro ?? "",
        getTitle: doc.ui.getTitle ?? "",
        getItems: doc.ui.getItems ?? [],
        introNote: doc.ui.introNote ?? "",
        startLabel: doc.ui.startLabel ?? "",
        changeLabel: doc.ui.changeLabel ?? "",
        counter: doc.ui.counter ?? "",
        answerA: doc.ui.answerA ?? "",
        answerB: doc.ui.answerB ?? "",
        answerC: doc.ui.answerC ?? "",
        prevLabel: doc.ui.prevLabel ?? "",
        backLabel: doc.ui.backLabel ?? "",
        weakestTitle: doc.ui.weakestTitle ?? "",
        firstStepLabel: doc.ui.firstStepLabel ?? "",
        emailLabel: doc.ui.emailLabel ?? "",
        emailPlaceholder: doc.ui.emailPlaceholder ?? "",
        sendLabel: doc.ui.sendLabel ?? "",
        consentText: doc.ui.consentText ?? "",
        privacyLabel: doc.ui.privacyLabel ?? "",
        successText: doc.ui.successText ?? "",
        errorText: doc.ui.errorText ?? "",
        resultCta: doc.ui.resultCta ?? "",
        restartLabel: doc.ui.restartLabel ?? "",
        closeLabel: doc.ui.closeLabel ?? "",
      },
      kinds: (doc.kinds ?? []).map((kind) => ({
        key: (kind.key ?? "fintech") as QuickCheckKindKey,
        title: kind.title ?? "",
        description: kind.description ?? "",
        introTitle: kind.introTitle ?? "",
        areas: (kind.areas ?? []).map((area) => ({ name: area.name ?? "", note: area.note ?? "" })),
        questions: (kind.questions ?? []).map((question) => ({
          area: question.area ?? 0,
          text: question.text ?? "",
          ...(opt(question.answerA) ? { answerA: question.answerA ?? undefined } : {}),
          ...(opt(question.answerB) ? { answerB: question.answerB ?? undefined } : {}),
          ...(opt(question.answerC) ? { answerC: question.answerC ?? undefined } : {}),
          ...(opt(question.note) ? { note: question.note ?? undefined } : {}),
          ...(opt(question.firstStep) ? { firstStep: question.firstStep ?? undefined } : {}),
        })),
      })),
      resultLabels: {
        low: doc.resultLabels?.low ?? "",
        mid: doc.resultLabels?.mid ?? "",
        high: doc.resultLabels?.high ?? "",
      },
      thresholds: { lowMax: doc.thresholds?.lowMax ?? 8, midMax: doc.thresholds?.midMax ?? 14 },
    };
  });
}
