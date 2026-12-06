import type { Locale, PackageContent } from "@/types/content";

/**
 * İki paket (2026-12-05, paketler v2 talimatı §1.3; vaat, vurgu ve "Size
 * kalan" metinleri v3, 2026-12-06). Site bu metni Sanity'deki
 * `package` belgelerinden okuyor (`package-rontgen`, `package-expansion`);
 * bu dosya seed-paketler-v2'nin kaynağı ve check:drift'in karşılaştırdığı
 * ayna. Sıra `order`. Advisory kart değil, kartların altındaki şerit
 * (metni homePage `retainer*` alanlarında, aynası `home.ts`).
 */
export const packages: Record<Locale, PackageContent[]> = {
  en: [
    {
      order: 1,
      slug: "rontgen",
      label: "01 · DIAGNOSIS",
      name: "Röntgen",
      promise: "See again what you look at every day.",
      promiseHighlight: "See again",
      audience: "Fintechs, banks and companies offering a financial product",
      items: [
        { boldPart: "Market and competitors:", text: "who is leaving you behind, and why" },
        { boldPart: "Customer journey:", text: "the step where you lose customers" },
        { boldPart: "Partners and infrastructure:", text: "the right partner, and whether you're locked in" },
        { boldPart: "Business model:", text: "where you earn, where you burn cash" },
        { boldPart: "Product strategy:", text: "which product, for whom, in what order" },
        { boldPart: "Roadmap:", text: "10 steps in order" },
      ],
      extraNote:
        "Not live yet? We look at your build plan and partner choice. Want to offer payments, cards or credit to your customers? That's covered here too.",
      outcome: "You spot where customers get stuck before they do.",
      ctaLabel: "Talk to us about Röntgen",
      secondaryCtaLabel: "Free Pre-Röntgen",
      theme: "light",
      icon: "scan",
    },
    {
      order: 2,
      slug: "expansion",
      label: "02 · ENTERING EUROPE",
      name: "Expansion",
      promise: "Don't look like a foreign company in Europe. Look like a local player.",
      promiseHighlight: "local player",
      audience: "Fintechs and banks expanding into Europe",
      items: [
        {
          boldPart: "Partners:",
          text: "we pick your banking, payments and identity verification partners and stay with you up to signing",
        },
        { boldPart: "Country:", text: "how customers there decide, what they trust, who you're up against" },
        { boldPart: "Sales channels:", text: "which channel, with whom; support until it's set up" },
      ],
      extraNote:
        "We've walked this corridor three times: we built insha from zero in Berlin, took RUUT into the UK, and worked on the international expansion of Paycell and Financell.",
      outcome: "Customers there see a brand they know, not a stranger.",
      ctaLabel: "Talk to us about Expansion",
      theme: "flare",
      icon: "route",
    },
  ],
  tr: [
    {
      order: 1,
      slug: "rontgen",
      label: "01 · BAKIŞ",
      name: "Röntgen",
      promise: "Her gün baktığınız şeyi yeniden görün.",
      promiseHighlight: "yeniden görün",
      audience: "Fintech'ler, bankalar ve finansal ürün sunan şirketler",
      items: [
        { boldPart: "Pazar ve rakipler:", text: "sizi kim, neden geride bırakıyor" },
        { boldPart: "Müşteri yolculuğu:", text: "müşteriyi hangi adımda kaybediyorsunuz" },
        { boldPart: "Partner ve altyapı:", text: "doğru partner mi, kilitlenme riski var mı" },
        { boldPart: "İş modeli:", text: "nerede kazanıyorsunuz, nerede para yakıyorsunuz" },
        { boldPart: "Ürün stratejisi:", text: "hangi ürün, kime, hangi sırayla" },
        { boldPart: "Yol haritası:", text: "sıraya konmuş 10 adım" },
      ],
      extraNote:
        "Henüz canlıda değilseniz kurulum planınıza ve partner seçiminize bakıyoruz. Müşterinize ödeme, kart ya da kredi eklemek istiyorsanız o da burada.",
      outcome: "Müşterinin takıldığı yeri ondan önce siz fark edersiniz.",
      ctaLabel: "Röntgen için görüşelim",
      secondaryCtaLabel: "Ücretsiz Ön Röntgen",
      theme: "light",
      icon: "scan",
    },
    {
      order: 2,
      slug: "expansion",
      label: "02 · AVRUPA'YA AÇILIŞ",
      name: "Expansion",
      promise: "Avrupa'da yabancı şirket gibi değil, yerel bir oyuncu gibi görünün.",
      promiseHighlight: "yerel bir oyuncu",
      audience: "Avrupa'ya açılmak isteyen fintech'ler ve bankalar",
      items: [
        {
          boldPart: "Partnerler:",
          text: "banka, ödeme ve kimlik doğrulama partnerinizi seçiyoruz, imzaya kadar yanınızdayız",
        },
        { boldPart: "Ülke:", text: "oranın müşterisi nasıl karar verir, neye güvenir, rakipler kim" },
        { boldPart: "Satış kanalları:", text: "hangi kanal, kiminle; kurulana kadar destek" },
      ],
      extraNote:
        "Bu koridoru üç kez yürüdük: insha'yı Berlin'de sıfırdan kurduk, RUUT'un İngiltere girişini yaptık, Paycell ve Financell'in yurt dışı açılımında çalıştık.",
      outcome: "Yeni pazarda müşteri size sıradan bir yabancı gibi değil, tanıdığı bir marka gibi bakar.",
      ctaLabel: "Expansion için görüşelim",
      theme: "flare",
      icon: "route",
    },
  ],
};
