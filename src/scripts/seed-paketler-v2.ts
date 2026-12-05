/**
 * Paketler v2 seed'i (2026-12-05): iki paket + Advisory retainer şeridi.
 * Aynadan (`src/content/packages.ts`, `home.ts`, `spark-nuri.ts`) yazar,
 * sabit _id'ler, tekrar çalıştırmak kopya üretmez.
 *
 *   npm run seed:paketler-v2            yazar
 *   npm run seed:paketler-v2 -- --dry   yazmadan ne yazılacağını gösterir
 *
 * Yazılanlar: package-rontgen ve package-expansion (createOrReplace, madde
 * listesi tamamen yeni); homePage packagesTitle, retainer* alanları ve SEO
 * açıklaması; siteSettings varsayılan SEO açıklaması (ana sayfanınkiyle
 * aynı); Nuri bölüm sonu kartının etiketi ("Paket · Advisory" artık paket
 * değil). Ön Kontrol penceresi (quickCheck, createOrReplace) ve açılış
 * düğmesi (heroPrimaryCta): sitedeki adı "Ücretsiz Ön Röntgen" (2026-12-05).
 * package-advisory: ona referans veren belge varsa referans
 * kaldırılır, sonra belge (ve varsa taslağı) silinir.
 */
import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../sanity/env";
import { home } from "../content/home";
import { nuri } from "../content/spark-nuri";
import { homeAddFields, packageDocs, quickCheckDoc } from "./paketler-docs";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN (.env.local).");

const dry = process.argv.includes("--dry");
const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

const lt = (en: string, tr: string) => ({ _type: "localeText" as const, en, tr });
const ls = (en: string, tr: string) => ({ _type: "localeString" as const, en, tr });

const ADVISORY = "package-advisory";

/** Nuri kartının etiketindeki eski metin → yeni (tam eşitlikte değişir). */
const NURI_LABEL_OLD = { en: "Package · Advisory", tr: "Paket · Advisory" };

async function main() {
  const creates = [...packageDocs(), quickCheckDoc()];
  const pick = (o: Record<string, unknown>, keys: string[]) => Object.fromEntries(keys.map((k) => [k, o[k]]));
  const homeFields = homeAddFields();
  const patches: { id: string; set: Record<string, unknown> }[] = [
    {
      id: "homePage",
      set: {
        ...pick(homeFields, ["heroPrimaryCta", "packagesTitle", "retainerLabel", "retainerTitle", "retainerText", "retainerCta"]),
        "seo.description": lt(home.en.seo.description, home.tr.seo.description),
      },
    },
    { id: "siteSettings", set: { "seo.description": lt(home.en.seo.description, home.tr.seo.description) } },
  ];

  const nuriLabel = await client.fetch<{ en?: string; tr?: string } | null>(`*[_id == "sparkEpisode-the-last-day-02"][0].service.label`);
  if (nuriLabel?.en === NURI_LABEL_OLD.en && nuriLabel?.tr === NURI_LABEL_OLD.tr) {
    patches.push({ id: "sparkEpisode-the-last-day-02", set: { "service.label": ls(nuri.en.service.label, nuri.tr.service.label) } });
  } else {
    console.log(`Nuri label not the old text, left as is: ${JSON.stringify(nuriLabel)}`);
  }

  // package-advisory'ye referans veren belgeler: referansı kaldır.
  const referrers = await client.fetch<{ _id: string; _type: string }[]>(
    `*[references($id) || references("drafts." + $id)]{ _id, _type }`,
    { id: ADVISORY },
  );
  const unsets: { id: string; paths: string[] }[] = [];
  for (const ref of referrers) {
    const doc = await client.getDocument(ref._id);
    const paths: string[] = [];
    const walk = (value: unknown, path: string) => {
      if (Array.isArray(value)) {
        value.forEach((item, i) => {
          const k = item && typeof item === "object" && "_key" in item ? (item as { _key: string })._key : null;
          walk(item, k ? `${path}[_key=="${k}"]` : `${path}[${i}]`);
        });
      } else if (value && typeof value === "object") {
        const ref = (value as { _ref?: string })._ref;
        if (ref === ADVISORY || ref === `drafts.${ADVISORY}`) {
          paths.push(path);
          return;
        }
        for (const [k, v] of Object.entries(value)) walk(v, path ? `${path}.${k}` : k);
      }
    };
    walk(doc, "");
    if (paths.length) unsets.push({ id: ref._id, paths });
  }
  const advisoryIds = await client.fetch<string[]>(`*[_id in [$id, "drafts." + $id]]._id`, { id: ADVISORY });

  const strays = await client.fetch<string[]>(`*[_type == "package" && !(_id in $ids) && !(_id in $adv)]._id`, {
    ids: creates.map((d) => d._id),
    adv: [ADVISORY, `drafts.${ADVISORY}`],
  });
  if (strays.length) console.warn(`Warning: other package documents exist: ${strays.join(", ")}`);

  console.log("createOrReplace:", creates.map((d) => d._id).join(", "));
  for (const p of patches) console.log(`patch ${p.id}:`, Object.keys(p.set).join(", "));
  console.log("references to package-advisory:", referrers.length ? JSON.stringify(unsets) : "none");
  console.log("delete:", advisoryIds.length ? advisoryIds.join(", ") : "nothing (already gone)");
  if (dry) return;

  const tx = client.transaction();
  for (const doc of creates) tx.createOrReplace(doc);
  for (const p of patches) tx.patch(p.id, (patch) => patch.set(p.set));
  for (const u of unsets) tx.patch(u.id, (patch) => patch.unset(u.paths));
  for (const id of advisoryIds) tx.delete(id);
  const result = await tx.commit();
  console.log(`committed ${result.transactionId}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
