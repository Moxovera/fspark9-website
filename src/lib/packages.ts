/** Ana sayfadaki Paketler bölümünün id'si (header, mobil menü ve eski hizmet adreslerinin 301 hedefi). */
export const PACKAGES_ID = "paketler";

/** Paketler bölümüne giden bağlantı: başka sayfadan `/#paketler`, TR'de `/tr#paketler`. */
export const PACKAGES_HREF = { pathname: "/", hash: PACKAGES_ID } as const;

/**
 * Vaatin vurgulanan kısmı (paketler v3 §2.2): metni [önce, vurgu, sonra]
 * olarak böler. Vurgu boşsa ya da vaatin içinde birebir geçmiyorsa null;
 * kart metni düz basar, geçmiyorsa build sırasında uyarı yazar.
 */
export function splitPromise(promise: string, highlight?: string): [string, string, string] | null {
  if (!highlight) return null;
  const at = promise.indexOf(highlight);
  if (at < 0) {
    console.warn(`[packages] promiseHighlight "${highlight}" not found in promise "${promise}"; highlight skipped.`);
    return null;
  }
  return [promise.slice(0, at), highlight, promise.slice(at + highlight.length)];
}
