import type { Locale, NextStepContent, SiteChrome } from "@/types/content";

/**
 * v2 site çerçevesinin metni. Kaynak: `_design/v2/fspark9-site-copy-v2.md`
 * §0 (menü, buton, footer). 2026-12-04: Services menüsü yerine Paketler
 * bağlantısı (paketler güncellemesi talimatı §3). Site bu metni Sanity'den okuyor; bu dosya seed-v3'ün kaynağı ve
 * check:drift'in karşılaştırdığı ayna.
 *
 * Copy dosyasında olmayan tek metinler ekran okuyucu etiketleri
 * (homeLabel, menuLabel, menuOpenLabel, menuCloseLabel): görünmüyorlar, board'daki
 * aria-label'lardan alındı, TR karşılıkları eklendi.
 */
export const chrome: Record<Locale, SiteChrome> = {
  en: {
    brandName: "fspark9",
    homeLabel: "fspark9 home",
    packagesLabel: "Packages",
    nav: [
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Spark", href: "/spark" },
    ],
    bookLabel: "Book a call",
    menuLabel: "Menu",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
    footer: {
      email: "info@fspark9.com",
      linkedinHref: "https://linkedin.com/in/mdikmen",
      linkedinLabel: "linkedin.com/in/mdikmen",
      legalLinks: [{ label: "Imprint", href: "/impressum" }],
      copyright: "© 2026 fspark9",
    },
    booking: {
      title: "Book a call",
      meta: "Free · 30 minutes",
      closeLabel: "Close",
      poweredBy: "Scheduling by cal.com",
    },
    legal: {
      backLabel: "Home",
      tabsLabel: "Legal pages",
      tabs: [
        { label: "Imprint", href: "/impressum" },
        { label: "Privacy", href: "/privacy" },
        { label: "Cookies", href: "/cookies" },
        { label: "Terms of use", href: "/terms" },
      ],
    },
  },
  tr: {
    brandName: "fspark9",
    homeLabel: "fspark9 ana sayfa",
    packagesLabel: "Paketler",
    nav: [
      { label: "İşler", href: "/work" },
      { label: "Hakkımda", href: "/about" },
      { label: "Spark", href: "/spark" },
    ],
    bookLabel: "Görüşme ayarla",
    menuLabel: "Menü",
    menuOpenLabel: "Menüyü aç",
    menuCloseLabel: "Menüyü kapat",
    footer: {
      email: "info@fspark9.com",
      linkedinHref: "https://linkedin.com/in/mdikmen",
      linkedinLabel: "linkedin.com/in/mdikmen",
      legalLinks: [{ label: "Künye", href: "/impressum" }],
      copyright: "© 2026 fspark9",
    },
    booking: {
      title: "Görüşme ayarla",
      meta: "Ücretsiz · 30 dakika",
      closeLabel: "Kapat",
      poweredBy: "Takvim cal.com ile",
    },
    legal: {
      backLabel: "Ana sayfa",
      tabsLabel: "Yasal sayfalar",
      tabs: [
        { label: "Künye", href: "/impressum" },
        { label: "Gizlilik", href: "/privacy" },
        { label: "Çerezler", href: "/cookies" },
        { label: "Kullanım şartları", href: "/terms" },
      ],
    },
  },
};

/**
 * Kapanış bloğu, her sayfada (yasal, thank-you ve 404 hariç). Copy §1.6.
 * Etiket ana sayfada numaralı ("04 · Next step"), diğer sayfalarda
 * numarasız: kullanıcı kararı, 24 Eylül 2026. TR'de Flare kesimi alan
 * kelime copy'de işaretli değil, EN'deki "live." karşılığı seçildi.
 */
export const nextStep: Record<Locale, NextStepContent> = {
  en: {
    label: "Next step",
    homeLabel: "04 · Next step",
    headlineLead: "Before a decision\nyou can't undo,",
    headlineCut: "let's talk.",
    steps: [
      "We talk for 30 minutes. Free.",
      "We tell you straight if we can add value.",
      "If we can, we send you the way forward in writing.",
    ],
    ctaLabel: "Book a call",
    precheckLinkLabel: "Start with 10 quick questions",
  },
  tr: {
    label: "Sonraki adım",
    homeLabel: "04 · Sonraki adım",
    headlineLead: "Geri dönmesi zor\nbir karardan önce",
    headlineCut: "konuşalım.",
    steps: [
      "30 dakika konuşuyoruz. Ücretsiz.",
      "Değer katabilir miyiz, açıkça söylüyoruz.",
      "Katabiliyorsak nasıl ilerleyeceğimizi yazıyla gönderiyoruz.",
    ],
    ctaLabel: "Görüşme ayarla",
    precheckLinkLabel: "Önce 10 soruyla kendinize bakın",
  },
};
