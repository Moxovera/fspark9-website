import payJson from "./sector/almanya-online-odeme.json";
import type { Locale, SparkPayReport } from "@/types/content";

/**
 * Spark sektör raporları Nº 10 · Almanya'da online nasıl ödenir, mini rapor
 * (layout "pay"). Metin Spark/Sector-almanya-online-odeme/
 * sektor-raporu-almanya-faturayla-odeme-icerik-tr-en.md'den birebir; iki dil
 * yan yana src/content/sector/almanya-online-odeme.json'da. Site bunu
 * Sanity'den okuyor (sparkEpisode.reportBody); bu dosya seed-v3'ün kaynağı
 * ve check:drift'in aynası.
 */
export const pay = payJson as Record<Locale, SparkPayReport>;
