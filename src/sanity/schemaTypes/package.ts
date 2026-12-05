import { defineArrayMember, defineField, defineType } from "sanity";
import { ls, lt, str } from "./fields";

// Ana sayfanın 01 · Paketler bölümündeki iki kart (Röntgen, Expansion; v2
// 2026-12-05). Sabit kimlikler: package-rontgen, package-expansion. Bölüm
// başlığı, "Kime:" ve "Size kalan:" ön ekleri ve kartların altındaki Advisory
// şeridi Home belgesinde (Packages sekmesi).

export default defineType({
  name: "package",
  title: "Package",
  type: "document",
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  fields: [
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      validation: (r) => r.required().integer().min(1).max(2),
    }),
    str("slug", "Slug", { required: true, description: "rontgen ya da expansion." }),
    ls("label", "Mono label", { description: "Ör. 01 · BAKIŞ" }),
    ls("name", "Name"),
    ls("promise", "Promise"),
    ls("audience", "Who it's for", { description: "\"Kime:\" ön eki olmadan." }),
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "packageItem",
          fields: [
            ls("boldPart", "Bold part (optional)", { description: "Maddenin başındaki kalın kısım, iki nokta dahil. Boşsa madde düz." }),
            lt("text", "Text"),
          ],
          preview: {
            select: { bold: "boldPart.en", text: "text.en" },
            prepare: ({ bold, text }: { bold?: string; text?: string }) => ({ title: [bold, text].filter(Boolean).join(" ") }),
          },
        }),
      ],
    }),
    lt("extraNote", "Extra note (optional)"),
    lt("outcome", "What you keep", { description: "\"Size kalan:\" ön eki olmadan." }),
    ls("ctaLabel", "Button", { description: "Randevu penceresini açar." }),
    ls("secondaryCtaLabel", "Second option (optional)", { description: "Butonun altında metin bağlantısı, Ücretsiz Ön Kontrol penceresini açar. Boşsa yok." }),
    defineField({
      name: "theme",
      title: "Theme",
      type: "string",
      options: {
        list: [
          { title: "Light (Röntgen)", value: "light" },
          { title: "Flare (Expansion)", value: "flare" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      options: {
        list: [
          { title: "Scan (Röntgen)", value: "scan" },
          { title: "Route (Expansion)", value: "route" },
        ],
      },
      validation: (r) => r.required(),
    }),
  ],
  preview: { select: { title: "name.en", subtitle: "label.tr" } },
});
