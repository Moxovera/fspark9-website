/**
 * Paketler v3 seed'i (2026-12-06): kartın başlığı artık vaat. Aynadan
 * (`src/content/packages.ts`, `home.ts`) sadece değişen alanları yazar, kalan
 * alanlara (Studio düzenlemeleri dahil) dokunmaz. Sabit _id'ler, tekrar
 * çalıştırmak aynı sonucu verir.
 *
 *   npm run seed:paketler-v3            yazar
 *   npm run seed:paketler-v3 -- --dry   yazmadan ne yazılacağını gösterir
 *   -- --only=packages | --only=label    sadece paket belgeleri ya da sadece homePage etiketi
 *
 * Veri seti canlıyla ortak: v2 kodu yeni vaat ve "Size kalan" metinlerini
 * sorunsuz gösterir, ama "SİZE KALAN" etiketini satır içinde basar. Önce
 * --only=packages, v3 kodu canlıya çıkınca --only=label.
 *
 * Yazılanlar: package-rontgen ve package-expansion `promise`,
 * `promiseHighlight`, `outcome` ("Size kalan" ön eki olmadan); homePage
 * `packagesOutcomeLabel` ("SİZE KALAN" / "WHAT YOU KEEP", bloğun etiketi).
 */
import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../sanity/env";
import { home } from "../content/home";
import { packages } from "../content/packages";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN (.env.local).");

const dry = process.argv.includes("--dry");
const only = process.argv.find((a) => a.startsWith("--only="))?.slice("--only=".length);
if (only && only !== "packages" && only !== "label") throw new Error(`unknown --only=${only}`);
const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

const ls = (en: string, tr: string) => ({ _type: "localeString" as const, en, tr });
const lt = (en: string, tr: string) => ({ _type: "localeText" as const, en, tr });

async function main() {
  const patches: { id: string; set: Record<string, unknown> }[] = packages.en.map((e, i) => {
    const t = packages.tr[i];
    if (e.slug !== t.slug) throw new Error(`package order mismatch: ${e.slug} vs ${t.slug}`);
    for (const [p, h] of [[e.promise, e.promiseHighlight], [t.promise, t.promiseHighlight]]) {
      if (!h || !p?.includes(h)) throw new Error(`${e.slug}: highlight "${h}" not in promise "${p}"`);
    }
    return {
      id: `package-${e.slug}`,
      set: {
        promise: ls(e.promise, t.promise),
        promiseHighlight: ls(e.promiseHighlight ?? "", t.promiseHighlight ?? ""),
        outcome: lt(e.outcome, t.outcome),
      },
    };
  });
  if (only === "label") patches.length = 0;
  if (only !== "packages") patches.push({ id: "homePage", set: { packagesOutcomeLabel: ls(home.en.packages.outcomeLabel, home.tr.packages.outcomeLabel) } });

  const ids = patches.map((p) => p.id);
  const found = await client.fetch<string[]>(`*[_id in $ids]._id`, { ids });
  const missing = ids.filter((id) => !found.includes(id));
  if (missing.length) throw new Error(`missing documents: ${missing.join(", ")}`);
  const drafts = await client.fetch<string[]>(`*[_id in $ids]._id`, { ids: ids.map((id) => `drafts.${id}`) });
  if (drafts.length) console.warn(`Warning: drafts exist and will hide these changes in Studio: ${drafts.join(", ")}`);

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
