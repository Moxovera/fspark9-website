import { defineArrayMember, defineField, defineType } from "sanity";
import { group, ls, lsList, lt, str } from "./fields";

// Site çerçevesi: header, footer, randevu penceresi,
// yasal sayfa sekmeleri ve her sayfanın sonundaki "Next step" bloğu.

const PATHS = ["/work", "/about", "/spark", "/impressum", "/privacy", "/cookies", "/terms"];

const navLink = defineArrayMember({
  type: "object",
  name: "navLink",
  fields: [ls("label", "Label"), defineField({ name: "href", title: "Page", type: "string", options: { list: PATHS } })],
  preview: { select: { title: "label.en", subtitle: "href" } },
});

export default defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "header", title: "Header", default: true },
    { name: "footer", title: "Footer" },
    { name: "booking", title: "Booking" },
    { name: "nextStep", title: "Next step" },
    { name: "legal", title: "Legal tabs" },
    { name: "seo", title: "SEO and logo" },
  ],
  fields: [
    defineField({ name: "title", title: "Internal title", type: "string", initialValue: "Site settings", readOnly: true, hidden: true }),
    defineField({ name: "seo", title: "Default SEO and OG image", type: "seo", group: "seo" }),
    defineField({
      name: "logo",
      title: "Logo (structured data)",
      description: "Google'ın arama sonucunda gösterdiği logo. Kare PNG.",
      type: "image",
      group: "seo",
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    str("brandName", "Brand name (screen readers)", { group: "header" }),
    ls("homeLabel", "Logo link label (screen readers)", { group: "header" }),
    ls("packagesLabel", "Packages link (first menu item)", { group: "header", description: "Ana sayfanın Paketler bölümüne gider." }),
    defineField({ name: "nav", title: "Links after Packages", type: "array", of: [navLink], group: "header" }),
    ls("bookLabel", "Book button", { group: "header" }),
    ls("menuLabel", "Mobile menu name (screen readers)", { group: "header" }),
    ls("menuOpenLabel", "Open menu (screen readers)", { group: "header" }),
    ls("menuCloseLabel", "Close menu (screen readers)", { group: "header" }),
    group(
      "footer",
      "Footer",
      [
        str("email", "Email"),
        str("linkedinHref", "LinkedIn URL"),
        str("linkedinLabel", "LinkedIn label"),
        defineField({ name: "legalLinks", title: "Legal links", type: "array", of: [navLink] }),
        str("copyright", "Copyright"),
      ],
      { group: "footer" },
    ),
    group(
      "booking",
      "Booking window",
      [
        str("calLink", "Cal.com link (user/event)"),
        ls("title", "Title"),
        ls("meta", "Meta line"),
        ls("closeLabel", "Close button"),
        ls("poweredBy", "Scheduling note"),
      ],
      { group: "booking" },
    ),
    group(
      "nextStep",
      "Next step block",
      [
        ls("label", "Label (subpages)"),
        ls("homeLabel", "Label (home, numbered)"),
        lt("headlineLead", "Headline", { description: "Her satır ayrı satırda; masaüstünde kırılımlar böyle kalır. Son satır aşağıdaki Flare kesimi." }),
        ls("headlineCut", "Headline end (Flare cut)"),
        lsList("steps", "Steps"),
        ls("ctaLabel", "Button"),
        ls("precheckLinkLabel", "Link under the button (opens the Free Pre-Röntgen window)"),
      ],
      { group: "nextStep" },
    ),
    group(
      "legal",
      "Legal pages",
      [
        ls("backLabel", "Back link"),
        ls("tabsLabel", "Tabs name (screen readers)"),
        defineField({ name: "tabs", title: "Tabs", type: "array", of: [navLink] }),
      ],
      { group: "legal" },
    ),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
