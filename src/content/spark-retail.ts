import retailJson from "./sector/almanya-bireysel-bankacilik.json";
import type { Locale, SparkRetailReport } from "@/types/content";

/**
 * Spark sektör raporları Nº 08 · Almanya bireysel bankacılık (layout
 * "retail"). Metin Spark/sector reports/almanya-bireysel/
 * sektor-raporu-almanya-bireysel-icerik-tr-en.md'den birebir; iki dil yan
 * yana src/content/sector/almanya-bireysel-bankacilik.json'da. Site bunu
 * Sanity'den okuyor (sparkEpisode.reportBody); bu dosya seed-v3'ün kaynağı
 * ve check:drift'in aynası.
 */
export const retail = retailJson as Record<Locale, SparkRetailReport>;
