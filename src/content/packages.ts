import type { Locale, PackageContent } from "@/types/content";

/**
 * Üç paket (2026-12-04, paketler güncellemesi talimatı §4.4). Site bu metni
 * Sanity'deki `package` belgelerinden okuyor (`package-rontgen`,
 * `package-expansion`, `package-advisory`); bu dosya seed-paketler'in
 * kaynağı ve check:drift'in karşılaştırdığı ayna. Sıra `order`.
 */
export const packages: Record<Locale, PackageContent[]> = {
  en: [
    {
      order: 1,
      slug: "rontgen",
      label: "01 · DIAGNOSIS",
      name: "Röntgen",
      promise: "We show you where you're losing and what to fix first.",
      audience: "Fintechs, banks and companies offering a financial product",
      items: [
        { boldPart: "Market and competitors:", text: "who is leaving you behind, and why" },
        { boldPart: "Customer journey:", text: "the exact step where you lose customers" },
        { boldPart: "Digital level:", text: "how digital you really are, and where the gaps are" },
        { boldPart: "Infrastructure and partners:", text: "lock-in risk, the right partner" },
        {
          boldPart: "Embedded finance:",
          text: "if you want to offer payments, cards or credit to your customers, which product and which partner",
        },
        { boldPart: "Business model:", text: "what earns, where you burn cash, whether the model holds" },
        { boldPart: "Roadmap:", text: "10 steps in order, what comes first" },
      ],
      extraNote: "Not live yet? We look at your build plan and partner choice, and the roadmap starts from zero.",
      outcome: "Not guesswork, an order. You know what to do first.",
      ctaLabel: "Talk to us about Röntgen",
      theme: "light",
      icon: "scan",
    },
    {
      order: 2,
      slug: "expansion",
      label: "02 · ENTERING EUROPE",
      name: "Expansion",
      promise: "Don't waste your first year in Europe.",
      audience: "Fintechs and banks expanding into Europe",
      items: [
        {
          boldPart: "Infrastructure and partners:",
          text: "choosing your banking, payments and identity verification partners, full support up to signing",
        },
        { boldPart: "Country briefing:", text: "how customers there decide, what they trust, who you're up against" },
        { boldPart: "Sales and distribution channels:", text: "which channel, with whom; hands on support until it's set up" },
      ],
      extraNote:
        "We've walked this corridor three times: we built insha from zero in Berlin, took RUUT into the UK, and worked on the international expansion of Paycell and Financell.",
      outcome: "Months not wasted. Money not spent on the wrong partner or the wrong channel.",
      ctaLabel: "Talk to us about Expansion",
      theme: "flare",
      icon: "route",
    },
    {
      order: 3,
      slug: "advisory",
      label: "03 · MONTHLY ADVISORY",
      name: "Advisory",
      promise: "An expert by your side on every big decision. Without hiring one.",
      audience: "Any team that wants regular expert support",
      items: [
        { text: "Regular strategy calls every month" },
        { boldPart: "Message line:", text: "write to us, we reply within one business day" },
        { boldPart: "We look before you send:", text: "partner offers, contracts, board decks" },
        { text: "With you in partner and investor meetings when needed" },
        { boldPart: "Month end note:", text: "what you got right, what you shouldn't skip" },
        { text: "Stop any month you like" },
      ],
      outcome: "Every decision made with an expert's eye, without the cost of hiring one.",
      ctaLabel: "Talk to us about Advisory",
      theme: "ink",
      icon: "chat",
    },
  ],
  tr: [
    {
      order: 1,
      slug: "rontgen",
      label: "01 · BAKIŞ",
      name: "Röntgen",
      promise: "Nerede kaybettiğinizi ve önce neyi düzelteceğinizi gösteriyoruz.",
      audience: "Fintech'ler, bankalar ve finansal ürün sunan şirketler",
      items: [
        { boldPart: "Pazar ve rakipler:", text: "sizi kim, neden geride bırakıyor" },
        { boldPart: "Müşteri yolculuğu:", text: "müşteriyi hangi adımda kaybediyorsunuz" },
        { boldPart: "Dijital seviye:", text: "ne kadar dijitalsiniz, boşluklar nerede" },
        { boldPart: "Altyapı ve partnerler:", text: "kilitlenme riski, doğru partner" },
        {
          boldPart: "Gömülü finans:",
          text: "müşterinize ödeme, kart ya da kredi sunacaksanız hangi ürün, hangi partnerle",
        },
        { boldPart: "İş modeli:", text: "ne kazandırıyor, nerede para yakıyorsunuz, model ayakta kalır mı" },
        { boldPart: "Yol haritası:", text: "sıraya konmuş 10 adım, önce ne sonra ne" },
      ],
      extraNote: "Henüz canlıda değilseniz kurulum planınıza ve partner seçiminize bakıyoruz, yol haritası sıfırdan çıkıyor.",
      outcome: "Tahmin değil, sıra. Önce neyi yapacağınızı bilirsiniz.",
      ctaLabel: "Röntgen için görüşelim",
      theme: "light",
      icon: "scan",
    },
    {
      order: 2,
      slug: "expansion",
      label: "02 · AVRUPA'YA AÇILIŞ",
      name: "Expansion",
      promise: "Avrupa'daki ilk yılınızı boşa harcamayın.",
      audience: "Avrupa'ya açılmak isteyen fintech'ler ve bankalar",
      items: [
        {
          boldPart: "Altyapı ve partnerler:",
          text: "banka, ödeme ve kimlik doğrulama partnerlerinin seçimi, imzaya kadar tam destek",
        },
        { boldPart: "Ülke sunumu:", text: "o ülkenin müşterisi nasıl karar verir, neye güvenir, rakipler kim" },
        { boldPart: "Satış ve dağıtım kanalları:", text: "hangi kanal, kiminle; kuruluma kadar destek" },
      ],
      extraNote:
        "Bu koridoru üç kez yürüdük: insha'yı Berlin'de sıfırdan kurduk, RUUT'un İngiltere girişini yaptık, Paycell ve Financell'in yurt dışı açılımında çalıştık.",
      outcome: "Boşa geçmeyen aylar. Yanlış partnere, yanlış kanala gitmeyen para.",
      ctaLabel: "Expansion için görüşelim",
      theme: "flare",
      icon: "route",
    },
    {
      order: 3,
      slug: "advisory",
      label: "03 · AYLIK DANIŞMANLIK",
      name: "Advisory",
      promise: "Her önemli kararda yanınızda bir uzman. İşe almadan.",
      audience: "Düzenli uzman desteği isteyen her ekip",
      items: [
        { text: "Her ay düzenli strateji görüşmeleri" },
        { boldPart: "Mesaj hattı:", text: "aklınıza takılanı yazın, 1 iş günü içinde döneriz" },
        { boldPart: "Göndermeden önce bakarız:", text: "partner teklifi, sözleşme, yönetim kurulu sunumu" },
        { text: "Gerektiğinde partner ve yatırımcı görüşmelerinde yanınızdayız" },
        { boldPart: "Ay sonu notu:", text: "neyi doğru yaptınız, neyi atlamamalısınız" },
        { text: "İstediğiniz ay bırakırsınız" },
      ],
      outcome: "Bir uzmanı işe almanın maliyetine girmeden, her kararı uzman gözüyle verirsiniz.",
      ctaLabel: "Advisory için görüşelim",
      theme: "ink",
      icon: "chat",
    },
  ],
};
