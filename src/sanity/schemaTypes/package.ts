import { defineArrayMember, defineField, defineType } from "sanity";
import { ls, lt, str } from "./fields";

// Ana sayfanın 01 · Paketler bölümündeki üç kart (Röntgen, Expansion,
// Advisory). Sabit kimlikler: package-rontgen, package-expansion,
// package-advisory. Bölüm başlığı, "Kime:" ve "Size kalan:" ön ekleri Home
// belgesinde (Packages sekmesi).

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
      validation: (r) => r.required().integer().min(1).max(3),
    }),
    str("slug", "Slug", { required: true, description: "rontgen, expansion ya da advisory." }),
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
    defineField({
      name: "theme",
      title: "Theme",
      type: "string",
      options: {
        list: [
          { title: "Light (Röntgen)", value: "light" },
          { title: "Flare (Expansion)", value: "flare" },
          { title: "Ink (Advisory)", value: "ink" },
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
          { title: "Chat (Advisory)", value: "chat" },
        ],
      },
      validation: (r) => r.required(),
    }),
  ],
  preview: { select: { title: "name.en", subtitle: "label.tr" } },
});
