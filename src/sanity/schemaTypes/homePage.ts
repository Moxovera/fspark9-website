import { defineArrayMember, defineField, defineType } from "sanity";
import { figureList, group, introFilmFields, ls, lsList, lt, singletonTitle, str, titleTextList, portraitField } from "./fields";

// Ana sayfa. Paket kartları package belgelerinden (Advisory şeridi burada), Spark kartları
// bölümlerden (sparkEpisode) geliyor; burada sadece bölüm metinleri.

export default defineType({
  name: "homePage",
  title: "Home",
  type: "document",
  groups: [
    { name: "opening", title: "Opening", default: true },
    { name: "packages", title: "01 Packages" },
    { name: "work", title: "02 Work" },
    { name: "withMe", title: "03 With me" },
    { name: "spark", title: "Spark" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    singletonTitle("Home"),
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
    group(
      "opening",
      "Opening",
      [
        lsList("eyebrowParts", "Eyebrow parts", { description: "Mobilde sadece ilki ve sonuncusu görünür." }),
        lsList("headlineSentences", "Headline, one sentence per line"),
        lt("intro", "Intro"),
        ls("portraitAlt", "Portrait alt text"),
        portraitField,
        lt("heroTextMobile", "Intro, phone only", { description: "Telefonda Intro yerine bu kısa metin görünür. Boşsa Intro." }),
        defineField({
          name: "showProof",
          title: "Show the proof line",
          type: "boolean",
          description: "Butonların altındaki üç rakamlık satır.",
          initialValue: true,
        }),
        str("bankCount", "Proof: banks built (number)"),
        ls("bankCountLabel", "Proof: banks built label"),
        defineField({
          name: "proofCase",
          title: "Proof: case for users and time to live",
          type: "reference",
          to: [{ type: "caseStudy" }],
          description: "Satırdaki ikinci ve üçüncü rakam bu vakanın Figures listesinin ikinci ve üçüncü rakamı.",
        }),
        ls("proofUsersLabel", "Proof: users label"),
        ls("proofLiveLabel", "Proof: time to live label"),
      ],
      { group: "opening" },
    ),
    ls("heroHighlightWord", "Headline: Flare cut word", {
      group: "opening",
      description: "Başlıkta sarı kesikle gösterilen kelime (ör. aylar / months). Başlıkta geçmiyorsa vurgu yok.",
    }),
    ls("heroPrimaryCta", "Main button (opens Quick Check)", { group: "opening" }),
    ls("heroSecondaryCta", "Second link (opens booking)", { group: "opening" }),
    ls("heroMicroLine", "Small line under the buttons", { group: "opening" }),
    ls("packagesLabel", "Label", { group: "packages" }),
    ls("packagesTitle", "Heading", { group: "packages" }),
    lt("packagesNote", "Note (right side)", { group: "packages" }),
    ls("packagesAudienceLabel", "Card prefix: who it's for", { group: "packages", description: "Ör. Kime:" }),
    ls("packagesOutcomeLabel", "Card label: what you keep", { group: "packages", description: "Kartın altındaki bloğun mono etiketi, ör. SİZE KALAN." }),
    ls("retainerLabel", "Advisory strip: mono label", { group: "packages", description: "Kartların altındaki şerit. Ör. AYRICA · AYLIK RETAINER" }),
    ls("retainerTitle", "Advisory strip: bold name", { group: "packages", description: "Paragrafın başında kalın, sonuna iki nokta eklenir. Ör. Advisory" }),
    lt("retainerText", "Advisory strip: text", { group: "packages", description: "Ad ve iki nokta olmadan kalan metin." }),
    ls("retainerCta", "Advisory strip: link", { group: "packages", description: "Randevu penceresini açar." }),
    group(
      "heroVideo",
      "Hero video",
      introFilmFields(),
      { group: "opening", description: "Açılıştaki fspark9 imaj filmi. About sayfasının kendi filmi var (About → Intro video)." },
    ),
    group(
      "work",
      "Work",
      [
        ls("label", "Label"),
        ls("heading", "Heading"),
        ls("allLinkLabel", "All cases link"),
        group("featured", "Featured case", [
          defineField({ name: "caseStudy", title: "Case", type: "reference", to: [{ type: "caseStudy" }] }),
          ls("label", "Label"),
          ls("heading", "Heading"),
          lt("text", "Text"),
          figureList("figures", "Figures", { exactly: 3 }),
          ls("linkLabel", "Link"),
        ]),
        defineField({
          name: "rows",
          title: "Other cases",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "caseRow",
              fields: [
                defineField({ name: "caseStudy", title: "Case", type: "reference", to: [{ type: "caseStudy" }] }),
                lt("line", "Line"),
                ls("tags", "Tags"),
              ],
              preview: { select: { title: "caseStudy.name.en", subtitle: "line.en" } },
            }),
          ],
        }),
        ls("alsoLabel", "Also label"),
        titleTextList("also", "Also (name and line)"),
      ],
      { group: "work" },
    ),
    group(
      "withMe",
      "What you get with me",
      [
        ls("label", "Label"),
        ls("heading", "Heading"),
        lt("text", "Text"),
        titleTextList("points", "Points"),
        ls("portraitAlt", "Portrait alt text"),
        portraitField,
      ],
      { group: "withMe" },
    ),
    group("spark", "Spark", [ls("cardLinkLabel", "Card link (published episode)")], {
      group: "spark",
      description: "Kartlar Spark bölümlerinden (yayında ve sıradaki) otomatik geliyor.",
    }),
  ],
  preview: { prepare: () => ({ title: "Home" }) },
});
