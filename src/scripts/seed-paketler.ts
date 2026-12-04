/**
 * Paketler güncellemesi seed'i (2026-12-04, talimat §6.2). Aynadan
 * (`src/content/packages.ts`, `quick-check.ts`, `home.ts`, `chrome.ts`,
 * `work.ts`) Sanity'ye yazar. Sabit _id'ler, tekrar çalıştırmak kopya
 * üretmez.
 *
 *   npm run seed:paketler                 add: yeni belgeler ve alanlar
 *   npm run seed:paketler -- --switch     switch: canlının da okuduğu alanlar
 *   ... --dry                             yazmadan ne yazılacağını gösterir
 *
 * add (canlı okumuyor, her an güvenli): package ×3, quickCheck, homePage
 * hero ve paket alanları, siteSettings.packagesLabel, caseStudy.slices.
 * switch (yeni kod canlıya çıktıktan sonra): homePage başlık, giriş metni,
 * mobil metin, İşler ve Bizimle çalışınca etiketleri, 4. madde, SEO
 * açıklaması; siteSettings Next step ana sayfa etiketi ve SEO açıklaması;
 * Son Gün Nº 01 (Bó) son sorusunun Zero to Live kartı metni ("ekibinizle
 * lansmana kadar" sözü kalktı, talimat §5). Gizlilik sayfasının Ön Kontrol
 * paragrafı ayrı: npm run seed:v3 -- --only=newsletter.
 * Spark bölümleri ve raporlarındaki eski hizmet adları paketlere bağlanır
 * (paketler-spark-renames.json: aynada yapılan değişikliklerin eski/yeni
 * çiftleri). Sadece eski metne birebir eşit alanlar değişir.
 * switch, add'i de içerir.
 */
import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../sanity/env";
import { sparkEpisodes } from "../content/spark";
import renames from "./paketler-spark-renames.json";
import {
  caseSlicePatches,
  homeAddFields,
  homeSwitchFields,
  packageDocs,
  quickCheckDoc,
  siteSettingsAddFields,
  siteSettingsSwitchFields,
} from "./paketler-docs";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN (.env.local).");

const dry = process.argv.includes("--dry");
const doSwitch = process.argv.includes("--switch");

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

async function main() {
  const creates = [...packageDocs(), quickCheckDoc()];
  const patches: { id: string; set: Record<string, unknown> }[] = [
    { id: "homePage", set: { ...homeAddFields(), ...(doSwitch ? homeSwitchFields() : {}) } },
    { id: "siteSettings", set: { ...siteSettingsAddFields(), ...(doSwitch ? siteSettingsSwitchFields() : {}) } },
    ...caseSlicePatches(),
  ];

  if (doSwitch) {
    // Bó yayında: sadece tek kartın metni, durum ve diğer alanlar değişmez.
    const option = (l: "en" | "tr") => sparkEpisodes[l]["01-bo"].finalQuestion.options.find((o) => o.service === "zero-to-live");
    const en = option("en");
    const tr = option("tr");
    const live = await client.fetch<{ _key: string; service: string }[] | null>(
      `*[_id == "sparkEpisode-01-bo"][0].finalQuestion.options[]{ _key, service }`,
    );
    const target = live?.find((o) => o.service === "zero-to-live");
    if (!en || !tr || !target) throw new Error("Bó zero-to-live option not found");
    patches.push({
      id: "sparkEpisode-01-bo",
      set: { [`finalQuestion.options[_key=="${target._key}"].body`]: { _type: "localeText", en: en.body, tr: tr.body } },
    });
  }

  if (doSwitch) {
    const map = new Map<string, string>(renames as [string, string][]);
    const docs = await client.fetch<Record<string, unknown>[]>(
      `*[_type in ["sparkEpisode", "sparkSection", "sparkFormat"] && !(_id in path("drafts.**"))]`,
    );
    for (const doc of docs) {
      const set: Record<string, string> = {};
      const walk = (value: unknown, path: string) => {
        if (typeof value === "string") {
          const next = map.get(value);
          if (next !== undefined && path) set[path] = next;
          // Sektör raporlarının gövdesi JSON metni (seed-v3 reportBodyJson): içindeki metinler değişir, sıra korunur.
          if (/^reportBody\.(en|tr)$/.test(path) && value.startsWith("{")) {
            let changed = false;
            const swap = (node: unknown): unknown => {
              if (typeof node === "string") {
                const hit = map.get(node);
                if (hit === undefined) return node;
                changed = true;
                return hit;
              }
              if (Array.isArray(node)) return node.map(swap);
              if (node && typeof node === "object") return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, swap(v)]));
              return node;
            };
            const body = swap(JSON.parse(value));
            if (changed) set[path] = JSON.stringify(body);
          }
        } else if (Array.isArray(value)) {
          value.forEach((item, i) => {
            const k = item && typeof item === "object" && "_key" in item ? (item as { _key: string })._key : null;
            walk(item, k ? `${path}[_key=="${k}"]` : `${path}[${i}]`);
          });
        } else if (value && typeof value === "object") {
          for (const [k, v] of Object.entries(value)) {
            if (k.startsWith("_")) continue;
            walk(v, path ? `${path}.${k}` : k);
          }
        }
      };
      walk(doc, "");
      if (Object.keys(set).length) patches.push({ id: doc._id as string, set });
    }
  }

  // Aynı tipte sabit _id dışında belge varsa (Studio'dan elle açılmış) uyar: kopya olmasın.
  const strays = await client.fetch<string[]>(
    `*[_type in ["package", "quickCheck"] && !(_id in $ids) && !(_id in path("drafts.**"))]._id`,
    { ids: creates.map((d) => d._id) },
  );
  if (strays.length) console.warn(`Warning: other package/quickCheck documents exist: ${strays.join(", ")}`);

  console.log(`phase: ${doSwitch ? "switch" : "add"}`);
  console.log("createOrReplace:", creates.map((d) => d._id).join(", "));
  for (const p of patches) console.log(`patch ${p.id}:`, Object.keys(p.set).join(", "));
  if (dry) return;

  const tx = client.transaction();
  for (const doc of creates) tx.createOrReplace(doc);
  for (const p of patches) tx.patch(p.id, (patch) => patch.set(p.set));
  const result = await tx.commit();
  console.log(`committed ${result.transactionId}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
