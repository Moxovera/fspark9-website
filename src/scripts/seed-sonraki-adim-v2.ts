/**
 * Sonraki adım v2 seed'i (2026-12-05): kapanış bloğunun yeni başlığı, üç
 * adımı, butonun altındaki Ön Röntgen bağlantısı ve Paketler başlık notu.
 * Aynadan (`src/content/chrome.ts` nextStep, `home.ts` packages.note) yazar.
 * Sadece iki tekil belgeyi yamalar (siteSettings, homePage; sabit _id),
 * tekrar çalıştırmak kopya üretmez.
 *
 *   npm run seed:sonraki-adim-v2            yazar
 *   npm run seed:sonraki-adim-v2 -- --dry   yazmadan ne yazılacağını gösterir
 */
import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../sanity/env";
import { nextStep } from "../content/chrome";
import { home } from "../content/home";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN (.env.local).");

const dry = process.argv.includes("--dry");
const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

const lt = (en: string, tr: string) => ({ _type: "localeText" as const, en, tr });
const ls = (en: string, tr: string) => ({ _type: "localeString" as const, en, tr });

let keySeq = 0;
const key = () => `step${++keySeq}`;

async function main() {
  const { en, tr } = nextStep;
  if (en.steps.length !== tr.steps.length) throw new Error("nextStep.steps: EN and TR lengths differ.");

  const patches: { id: string; set: Record<string, unknown> }[] = [
    {
      id: "siteSettings",
      set: {
        "nextStep.headlineLead": lt(en.headlineLead, tr.headlineLead),
        "nextStep.headlineCut": ls(en.headlineCut, tr.headlineCut),
        "nextStep.steps": en.steps.map((step, i) => ({ _key: key(), ...ls(step, tr.steps[i]) })),
        "nextStep.precheckLinkLabel": ls(en.precheckLinkLabel ?? "", tr.precheckLinkLabel ?? ""),
      },
    },
    { id: "homePage", set: { packagesNote: lt(home.en.packages.note, home.tr.packages.note) } },
  ];

  const before = await client.fetch(`{
    "nextStep": *[_id == "siteSettings"][0].nextStep{ headlineLead, headlineCut, steps, precheckLinkLabel },
    "packagesNote": *[_id == "homePage"][0].packagesNote
  }`);
  console.log("before:", JSON.stringify(before, null, 2));
  for (const p of patches) console.log(`patch ${p.id}:`, JSON.stringify(p.set, null, 2));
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
