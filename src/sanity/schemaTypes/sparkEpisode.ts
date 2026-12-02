import { defineArrayMember, defineField, defineType, type ConditionalPropertyCallback, type SanityDocument } from "sanity";
import { decisionFields } from "./sparkEpisodeDecisions";
import { radarFields } from "./sparkEpisodeRadar";
import { reportFields } from "./sparkEpisodeReport";
import { storyFields } from "./sparkEpisodeStory";
import { ls, lt, str } from "./fields";

// Bir Spark bölümü. Gün sayısı launchDate/closureDate'ten hesaplanır
// (components/spark/day/dayMath.ts), elle yazılmaz. `hook` format
// sayfasındaki satırın cümlesi, `cardLine` ana sayfadaki kartın.
//
// Son Gün v3 (2026-09-26): bölüm sayfası bir hikâye; alanları "Story"
// sekmesinde (sparkEpisodeStory.ts). Eski `blocks` (Record/Reading/Note
// ve altı mekanik), `standfirst`, `parent`, `evidenceTakenAt` şemadan
// çıktı.
//
// Nº 02 (Nuri, 2026-09-29): ikinci şablon, karar blokları. `layout`
// hangisinin kullanılacağını seçer; diğerinin sekmesi gizlenir
// (sparkEpisodeDecisions.ts).
//
// Sektör raporları Nº 01 (Bauspar, 2026-10-05): üçüncü şablon, `report`
// (sparkEpisodeReport.ts). Her şablonun sekmesi sadece kendi layout'unda
// görünür.
//
// On the Radar Nº 01 (finmid, 2026-10-11): dördüncü şablon, `radar`
// (sparkEpisodeRadar.ts), gövdesi tek JSON.
const layoutOf = (document: SanityDocument | undefined) => document?.layout ?? "story";
const hideUnlessStory: ConditionalPropertyCallback = ({ document }) => layoutOf(document) !== "story";
const hideUnlessDecisions: ConditionalPropertyCallback = ({ document }) => layoutOf(document) !== "decisions";
// Sektör raporları Nº 02 (DORA, 2026-10-16): beşinci şablon, `dora`. Gövdesi
// Bauspar gibi Report sekmesindeki reportBody (şekli SparkDoraReport).
// Sektör raporları Nº 03 (PSD3, PSR ve FiDA, 2026-10-27): altıncı şablon,
// `psd3`. Gövde yine reportBody (şekli SparkPsd3Report).
// Sektör raporları Nº 04 (KYC ve KYB, 2026-11-02): yedinci şablon, `kyc`.
// Gövde yine reportBody (şekli SparkKycReport).
// Sektör raporları Nº 05 (Almanya KOBİ bankacılığı, 2026-11-06): sekizinci
// şablon, `sme`. Gövde yine reportBody (şekli SparkSmeReport).
// Sektör raporları Nº 07 (Türkiye katılım bankacılığı haritası, 2026-12-02):
// dokuzuncu şablon, `katilim`. Gövde yine reportBody (şekli SparkKatilimReport).
const hideUnlessReport: ConditionalPropertyCallback = ({ document }) => !["report", "dora", "psd3", "kyc", "sme", "katilim"].includes(String(layoutOf(document)));
const hideUnlessRadar: ConditionalPropertyCallback = ({ document }) => layoutOf(document) !== "radar";
// Hazır görseller (2026-10-27): fotoğraf ve uygulama ekranları, hikâye ve
// karar bloklarında. Bölüm alanlarının dışında ayrı dizi: seed chapters'ı
// baştan yazıyor, görseller orada olsaydı her seed'de silinirdi.
const hideUnlessStoryOrDecisions: ConditionalPropertyCallback = ({ document }) => !["story", "decisions"].includes(String(layoutOf(document)));

export default defineType({
  name: "sparkEpisode",
  title: "Spark Episode",
  type: "document",
  groups: [
    { name: "meta", title: "Episode", default: true },
    { name: "story", title: "Story" },
    { name: "decisions", title: "Decisions" },
    { name: "report", title: "Report" },
    { name: "radar", title: "Radar" },
  ],
  fields: [
    defineField({
      name: "format",
      title: "Format",
      type: "reference",
      to: [{ type: "sparkFormat" }],
      group: "meta",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "number",
      title: "Episode number",
      type: "number",
      group: "meta",
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({ name: "slug", title: "Slug", type: "localeSlug", group: "meta" }),
    defineField({ name: "seo", title: "SEO", type: "seo", group: "meta" }),
    defineField({ name: "subject", title: "Subject", type: "localeString", group: "meta" }),
    defineField({
      name: "layout",
      title: "Page layout",
      type: "string",
      group: "meta",
      description: "story: Bó gibi hikâye ve kart · decisions: Nuri gibi karar blokları · report: sektör raporu · dora: sektör raporu Nº 02 (Domino, Elif) · psd3: sektör raporu Nº 03 (PSD3, PSR ve FiDA) · kyc: sektör raporu Nº 04 (KYC ve KYB) · sme: sektör raporu Nº 05 (Almanya KOBİ bankacılığı) · katilim: sektör raporu Nº 07 (Türkiye katılım bankacılığı haritası) · radar: On the Radar",
      options: { list: ["story", "decisions", "report", "dora", "psd3", "kyc", "sme", "katilim", "radar"], layout: "radio" },
      initialValue: "story",
    }),
    defineField({ name: "city", title: "City", type: "string", group: "meta" }),
    defineField({ name: "country", title: "Country", type: "string", group: "meta" }),
    defineField({ name: "launchDate", title: "Launch date", type: "date", group: "meta" }),
    defineField({
      name: "launchPrecision",
      title: "Launch date precision",
      type: "string",
      group: "meta",
      description: "month: gün kamuya açık değil, tarih ayın ilk günü.",
      options: { list: ["day", "month"] },
      initialValue: "day",
    }),
    defineField({
      name: "durationLabel",
      title: "Duration (optional, replaces the day count)",
      type: "localeString",
      group: "meta",
      description: "Ör. \"7 years\". Boşsa gün sayısı tarihlerden hesaplanır.",
    }),
    defineField({
      name: "closureDate",
      title: "Closure date (henüz kapanmadıysa boş)",
      type: "date",
      group: "meta",
    }),
    defineField({
      name: "hook",
      title: "Line on the format page",
      type: "localeText",
      group: "meta",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      group: "meta",
      description: "coming: listede linksiz satır, sayfası yok, sayılmıyor.",
      options: { list: ["published", "coming", "draft"] },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "cardLine",
      title: "Home card line (optional, falls back to hook)",
      type: "localeText",
      group: "meta",
    }),
    defineField({
      name: "cardLinkLabel",
      title: "Home card link label (optional)",
      type: "localeString",
      group: "meta",
      description: "Boşsa ana sayfanın ortak etiketi (Read the episode). Ör. sektör raporunda \"Read the report\".",
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "date",
      group: "meta",
      description: "On the Radar'da bu gün \"radara girdiği gün\" olarak sayıda ve listede görünür; her radar sayısında zorunlu.",
      validation: (r) =>
        r.custom((value, context) => (context.document?.layout === "radar" && !value ? "Radar sayısında radara giriş tarihi zorunlu." : true)),
    }),
    defineField({ name: "lastCheckedAt", title: "Last checked at", type: "date", group: "meta" }),
    defineField({
      name: "gated",
      title: "Gate the rest behind the newsletter",
      type: "boolean",
      group: "meta",
      initialValue: false,
      hidden: hideUnlessReport,
      description:
        "Devamı bültenle açılsın: özet açık, devamı bulanık, kart ortada. Kayıt olan okur sayfa yenilenmeden raporu okur. Metin HTML'de durur (arama motoru okur). Kapalıysa rapor tamamen açık.",
    }),
    defineField({
      name: "previewLive",
      title: "Live on preview deployments",
      type: "boolean",
      group: "meta",
      description:
        "Status coming ya da draft iken sadece preview (staging) adresinde yayındaki gibi görünür; canlı sitede coming (linksiz satır) ya da draft (hiç görünmez) kalır. Canlıya çıkınca status published yapılır, bu alan kaldırılır.",
    }),
    ...storyFields.map((field) => ({ ...field, hidden: hideUnlessStory })),
    defineField({
      name: "images",
      title: "Images (photos, app screens)",
      description:
        "Hazır görseller. Place: hikâyede bölüm id'si (ch1, ch2), karar bloklarında d1, d2, r1, twist. Görsel o bölümün metninin altında çıkar.",
      type: "array",
      group: ["story", "decisions"],
      hidden: hideUnlessStoryOrDecisions,
      of: [
        defineArrayMember({
          type: "object",
          name: "sparkEpisodeImage",
          fields: [
            str("at", "Place (ch1, d1, r1, twist)", { required: true }),
            defineField({ name: "image", title: "Image", type: "image", validation: (r) => r.required() }),
            ls("alt", "Alt text"),
            lt("caption", "Caption"),
            ls("credit", "Credit (source, licence)"),
            defineField({ name: "href", title: "Credit link", type: "url" }),
          ],
          preview: { select: { title: "caption.en", subtitle: "at", media: "image" } },
        }),
      ],
    }),
    ...decisionFields.map((field) => ({ ...field, group: "decisions", hidden: hideUnlessDecisions })),
    ...reportFields.map((field) => ({ ...field, group: "report", hidden: hideUnlessReport })),
    ...radarFields.map((field) => ({ ...field, group: "radar", hidden: hideUnlessRadar })),
  ],
  preview: {
    select: { title: "subject.en", subtitle: "format.name.en" },
  },
});
