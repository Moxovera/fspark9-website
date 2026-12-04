/** Ana sayfadaki Paketler bölümünün id'si (header, mobil menü ve eski hizmet adreslerinin 301 hedefi). */
export const PACKAGES_ID = "paketler";

/** Paketler bölümüne giden bağlantı: başka sayfadan `/#paketler`, TR'de `/tr#paketler`. */
export const PACKAGES_HREF = { pathname: "/", hash: PACKAGES_ID } as const;
