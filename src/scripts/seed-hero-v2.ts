/**
 * Ana sayfa hero v2 seed'i (2026-12-06). Aynadan (`src/content/home.ts`) sadece
 * değişen alanları yazar: homePage başlığı (opening.headlineSentences), Flare
 * kesim (heroHighlightWord), açılış metni (opening.intro ve
 * opening.heroTextMobile), SEO açıklaması; siteSettings varsayılan SEO
 * açıklaması (ana sayfanınkiyle aynı). Tekrar çalıştırmak aynı sonucu verir.
 *
 *   npm run seed:hero-v2            yazar
 *   npm run seed:hero-v2 -- --dry   yazmadan ne yazılacağını gösterir
 *
 * Sonra OG görselleri: bir sunucu çalışırken `npm run upload-og-image`.
 */
import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../sanity/env";
import { home } from "../content/home";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN (.env.local).");

const dry = process.argv.includes("--dry");
const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

const ls = (en: string, tr: string) => ({ _type: "localeString" as const, en, tr });
const lt = (en: string, tr: string) => ({ _type: "localeText" as const, en, tr });

async function main() {
  const e = home.en;
  const t = home.tr;
  if (e.opening.headlineSentences.length !== t.opening.headlineSentences.length) throw new Error("headline EN/TR length mismatch");
  for (const o of [e.opening, t.opening]) {
    if (!o.headlineSentences.some((s) => s.includes(o.highlightWord))) throw new Error(`cut "${o.highlightWord}" not in headline`);
  }
  const description = lt(e.seo.description, t.seo.description);
  const patches = [
    {
      id: "homePage",
      set: {
        "opening.headlineSentences": e.opening.headlineSentences.map((en, i) => ({ _key: `h${i}`, ...ls(en, t.opening.headlineSentences[i]) })),
        heroHighlightWord: ls(e.opening.highlightWord, t.opening.highlightWord),
        "opening.intro": lt(e.opening.intro, t.opening.intro),
        "opening.heroTextMobile": lt(e.opening.heroTextMobile, t.opening.heroTextMobile),
        "seo.description": description,
      },
    },
    { id: "siteSettings", set: { "seo.description": description } },
  ];
  for (const p of patches) console.log(`patch ${p.id}:`, JSON.stringify(p.set));
  if (dry) return;
  const tx = client.transaction();
  for (const p of patches) tx.patch(p.id, (patch) => patch.set(p.set));
  const result = await tx.commit();
  console.log(`committed ${result.transactionId}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
