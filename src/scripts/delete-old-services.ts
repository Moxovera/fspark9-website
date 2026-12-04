/**
 * Eski hizmet içeriğinin temizliği (paketler talimatı §6.3, 2026-12-04).
 * Canlı paketlerle doğrulandıktan sonra bir kez çalıştırılır.
 *
 *   npx tsx --env-file=.env.local src/scripts/delete-old-services.ts --dry
 *   npx tsx --env-file=.env.local src/scripts/delete-old-services.ts
 *
 * Sıra: önce GROQ ile referanslar kontrol edilir; bilinen tek referans
 * caseStudy.services (vaka kadranı artık caseStudy.slices okuyor). Bunlar ve
 * kullanılmayan eski alanlar kaldırılır, sonra servicePage ×4 ve servicesPage
 * (taslaklarıyla) silinir. Silinen _id'ler yazdırılır. Yedek:
 * backups/production-2026-12-04.tar.gz.
 */
import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../sanity/env";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN (.env.local).");
const dry = process.argv.includes("--dry");
const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

const UNSETS: Record<string, string[]> = {
  homePage: [
    "startWhereYouAre",
    "fourServices",
    "servicesVideo",
    "opening.cutWord",
    "opening.ctaLabel",
    "opening.secondaryLinkLabel",
  ],
  siteSettings: ["servicesLabel", "servicesMenu"],
};
const ALLOWED_REFERRERS = new Set(["caseStudy"]);

async function main() {
  const ids = await client.fetch<string[]>(`*[_type in ["servicePage", "servicesPage"]]._id`);
  const published = ids.filter((id) => !id.startsWith("drafts."));
  const all = [...new Set([...published, ...published.map((id) => `drafts.${id}`), ...ids])];

  const referrers = await client.fetch<{ _id: string; _type: string }[]>(
    `*[references($ids) && !(_type in ["servicePage", "servicesPage"])]{ _id, _type }`,
    { ids: all },
  );
  const unexpected = referrers.filter((r) => !ALLOWED_REFERRERS.has(r._type));
  if (unexpected.length) {
    throw new Error(`Unexpected references, nothing deleted: ${unexpected.map((r) => `${r._id} (${r._type})`).join(", ")}`);
  }

  console.log("referrers (services field unset):", referrers.map((r) => r._id).join(", ") || "none");
  for (const [id, fields] of Object.entries(UNSETS)) console.log(`unset ${id}:`, fields.join(", "));
  console.log("delete:", all.join(", "));
  if (dry) return;

  const tx = client.transaction();
  for (const r of referrers) tx.patch(r._id, (p) => p.unset(["services"]));
  for (const [id, fields] of Object.entries(UNSETS)) tx.patch(id, (p) => p.unset(fields));
  for (const id of all) tx.delete(id);
  const result = await tx.commit();
  console.log(`committed ${result.transactionId}`);

  const left = await client.fetch<number>(`count(*[_type in ["servicePage", "servicesPage"]])`);
  const refsLeft = await client.fetch<number>(`count(*[references($ids)])`, { ids: all });
  console.log(`left: ${left} documents, ${refsLeft} references`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
