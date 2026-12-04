import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'tr'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  // hreflang HTML'de (toMetadata) ve sitemap'te. next-intl'in Link
  // başlığı dile göre değişen Spark slug'larını bilmiyor, yanlış TR/EN
  // adresi yazıyordu; kapalı.
  alternateLinks: false,
  // dc.html'in routes tablosuyla doğrulandı — impressum EN/TR'de aynı,
  // terms/privacy/cookies'in TR path'leri farklı.
  pathnames: {
    '/': '/',
    // Hizmet sayfaları 2026-12-04'te kalktı (paketler güncellemesi); eski
    // adresler next.config.ts'te ana sayfanın #paketler bölümüne 301.
    '/work': '/work',
    '/work/[slug]': '/work/[slug]',
    // v2: /story'nin yeni adı (brief v4 §3). /story 301'i next.config.ts'te.
    '/about': '/about',
    '/spark': '/spark',
    // formatSlug'un kendisi zaten locale'e göre farklı değer taşıyor
    // (the-last-day / son-gun) — next-intl'in statik pathnames haritası
    // içerik başına farklı slug çevirisini desteklemiyor, bu yüzden
    // segment adı iki dilde de aynı, gerçek çeviri route param'ında.
    '/spark/[formatSlug]': '/spark/[formatSlug]',
    '/spark/[formatSlug]/[episodeSlug]': '/spark/[formatSlug]/[episodeSlug]',
    '/thank-you': '/thank-you',
    // Spark bülteni kaydından sonra Kit formunun yönlendirdiği sayfa.
    // Kit onay mailindeki linke tıklandıktan sonra.
    '/newsletter-confirmed': { en: '/newsletter-confirmed', tr: '/bulten-onaylandi' },
    '/newsletter-thank-you': { en: '/newsletter-thank-you', tr: '/bulten-tesekkurler' },
    // Lead sayfası: İngiltere KOBİ raporu PDF'i (iki dilde aynı yol).
    '/uk-sme': '/uk-sme',
    // Lead sayfası: Türkiye katılım bankacılığı raporu PDF'i (iki dilde aynı yol).
    '/katilim-haritasi': '/katilim-haritasi',
    '/impressum': '/impressum',
    '/terms': { en: '/terms', tr: '/kullanim-sartlari' },
    '/privacy': { en: '/privacy', tr: '/gizlilik' },
    '/cookies': { en: '/cookies', tr: '/cerezler' },
  },
})
