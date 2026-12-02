import katilimJson from "./sector/katilim-haritasi.json";
import type { Locale, SparkKatilimReport } from "@/types/content";

/**
 * Spark sektör raporları Nº 07 · Türkiye katılım bankacılığı haritası
 * (layout "katilim"). Metin Spark/sector reports/katilim-haritasi/
 * sektor-raporu-katilim-haritasi-icerik-tr-en.md'den birebir; iki dil yan
 * yana src/content/sector/katilim-haritasi.json'da. Site bunu Sanity'den
 * okuyor (sparkEpisode.reportBody); bu dosya seed-v3'ün kaynağı ve
 * check:drift'in aynası.
 */
export const katilim = katilimJson as Record<Locale, SparkKatilimReport>;
