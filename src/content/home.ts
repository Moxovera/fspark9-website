import { packages } from "@/content/packages";
import type { HomeContent, Locale } from "@/types/content";

/**
 * Ana sayfa (v2). Kaynak: `_design/v2/fspark9-site-copy-v2.md` §1 ve §6c.
 * Site bu metni Sanity'den okuyor; bu dosya seed-v3'ün kaynağı ve
 * check:drift'in karşılaştırdığı ayna.
 *
 * Spark kartları Sanity'de bölümlerden kuruluyor; Bó kartındaki tarih
 * publishedAt'ten, buradaki değer aynı tarihin yazılı hali.
 *
 * 2026-12-04 paketler güncellemesi: açılış metni, 01 · Paketler (kartlar
 * src/content/packages.ts), bölüm numaraları ve 03'ün dördüncü maddesi
 * talimattan. Kanıt satırı Studio'da kapalı (showProof false), ayna da öyle.
 */
export const home: Record<Locale, HomeContent> = {
  en: {
    seo: {
      title: "fspark9 · Fintech and digital banking advisory",
      description:
        "Don't lose months on your financial product. Röntgen and Expansion packages for fintechs, banks and companies launching a financial product, with monthly Advisory if you need it.",
    },
    opening: {
      eyebrowParts: ["fspark9", "Fintech and digital banking advisory"],
      headlineSentences: ["Don't lose months on your financial product."],
      highlightWord: "months",
      intro:
        "Choosing a partner, entering a new market or stuck on growth: we look in from outside and make the call with you. For fintechs, banks and companies launching a financial product.",
      primaryCtaLabel: "Free Röntgen Preview",
      secondaryCtaLabel: "Book a call",
      microLine: "10 questions · 4 minutes · your 3 weakest spots",
      portraitAlt: "Mehmet Burak Dikmen",
      heroTextMobile:
        "Choosing a partner, entering a new market or stuck on growth: we look in from outside and make the call with you. For fintechs, banks and companies launching a financial product.",
    },
    heroVideo: {
      youtubeId: "mHTk5Mw1UBQ",
      durationLabel: "1:31",
      buttonLabel: "fspark9 in one minute",
      ariaLabel: "Watch the fspark9 film, 1 minute 31 seconds",
      title: "When does your financial product go live?",
      caption: "When do you go live?",
      closeLabel: "Close",
    },
    packages: {
      label: "01 · Packages",
      title: "Two packages. Pick the one you need.",
      note: "No prices here. After a 30 minute call we send a written, fixed quote.",
      audienceLabel: "Who it's for:",
      outcomeLabel: "What you keep:",
      items: packages.en,
      retainer: {
        label: "ALSO · MONTHLY RETAINER",
        title: "Advisory",
        text: "After a package or on its own, we stay with you month by month. Regular calls, a message line answered within one business day, a second look before you send. Stop any month you like.",
        ctaLabel: "Talk to us about Advisory",
      },
    },
    work: {
      label: "02 · Work",
      heading: "Built and launched.",
      allLinkLabel: "All cases",
      featured: {
        slug: "insha",
        label: "insha · Zero to Live",
        heading: "Europe’s first interest free digital bank. Built from zero.",
        text: "Proposition, BaaS partners, experience and growth. Live in Germany on solarisBank, with a Mastercard debit card.",
        figures: [
          { value: "300%+", label: "user growth through 2020" },
          { value: "65,000+", label: "users in Germany" },
          { value: "6 months", label: "to live" },
        ],
        linkLabel: "Read the case",
        screens: [
          { src: "/assets/insha-screenshot-1.webp", alt: "insha app home screen" },
          { src: "/assets/insha-screenshot-2.webp", alt: "insha card screen" },
        ],
      },
      rows: [
        {
          slug: "ruut",
          name: "RUUT",
          line: "A digital bank built on top of a money transfer app. Now live in the UK.",
          tags: "Zero to Live, Expansion",
        },
      ],
      alsoLabel: "Also",
      also: [
        { title: "Turkcell", text: "Paycell and Financell, international expansion" },
        { title: "Albaraka", text: "Strategy" },
      ],
    },
    withMe: {
      label: "03 · What you get with us",
      heading: "Money can’t be sold like chocolate. It’s earned through trust.",
      text: "We've built banks in a countries where nobody knew the brands. The team went to people’s weddings before anyone handed over their money. Grilled with them. No deck teaches you this part. ",
      points: [
        {
          title: "+10 years intense experience",
          text: "We’ve spent more than ten years building fintech and digital banking products. You get that experience first hand.",
        },
        {
          title: "We’ve had the same headaches",
          text: "The wrong partner, a flow sent back by compliance, a launch date that keeps slipping. We’ve lived through all of them.",
        },
        {
          title: "A recommendation with every decision",
          text: "You get a clear call, the reasons behind it and what it costs. Something your board can say yes to.",
        },
        {
          title: "Outside eyes, inside knowledge",
          text: "We don't sit in your team. We look in from outside and make the call with you.",
        },
      ],
      portraitAlt: "Mehmet Burak Dikmen",
    },
    spark: {
      // Yayın tarihine göre yeniden eskiye (ilk kart büyük), en yeni üç. Sanity'deki sıralamayla aynı.
      cards: [
        {
          format: "Sector report",
          number: "Nº 08",
          title: "German retail banking",
          line: "3.5 trillion euros in deposits, two rate hikes, four new foreign banks. A map of Germany's deposit war.",
          date: "3 Dec 2026",
          linkLabel: "Read the report",
          href: {
            pathname: "/spark/[formatSlug]/[episodeSlug]",
            params: { formatSlug: "sector-reports", episodeSlug: "almanya-bireysel-bankacilik" },
          },
        },
        {
          format: "Sector report",
          number: "Nº 09",
          title: "UK SME banking",
          line: "The account now opens in an app. Credit, cards and the books still sit behind other doors.",
          date: "3 Dec 2026",
          linkLabel: "Read the report",
          href: {
            pathname: "/spark/[formatSlug]/[episodeSlug]",
            params: { formatSlug: "sector-reports", episodeSlug: "uk-sme" },
          },
        },
        {
          format: "Sector report",
          number: "Nº 07",
          title: "Türkiye participation banking",
          line: "14 licences, nearly the same shelf. A map of Türkiye's participation banks, read by what stands behind them rather than what they sell.",
          date: "2 Dec 2026",
          linkLabel: "Read the report",
          href: {
            pathname: "/spark/[formatSlug]/[episodeSlug]",
            params: { formatSlug: "sector-reports", episodeSlug: "katilim-haritasi" },
          },
        },
      ],
    },
  },
  tr: {
    seo: {
      title: "fspark9 · Fintech ve dijital bankacılık danışmanlığı",
      description:
        "Finansal ürününüzde aylar kaybetmeyin. Fintech'ler, bankalar ve finansal ürün çıkaran şirketler için Röntgen ve Expansion paketleri, isteyene aylık Advisory.",
    },
    opening: {
      eyebrowParts: ["fspark9", "Fintech ve dijital bankacılık danışmanlığı"],
      headlineSentences: ["Finansal ürününüzde aylar kaybetmeyin."],
      highlightWord: "aylar",
      intro:
        "Partner mi seçiyorsunuz, yeni bir pazara mı açılıyorsunuz, yoksa ürününüz bir türlü büyümüyor mu? Dışarıdan bakıp kararı sizinle birlikte veriyoruz. Fintech'ler, bankalar ve finansal ürün çıkaran şirketler için.",
      primaryCtaLabel: "Ücretsiz Ön Röntgen",
      secondaryCtaLabel: "Görüşme ayarla",
      microLine: "10 soru · 4 dakika · en zayıf 3 noktanız",
      portraitAlt: "Mehmet Burak Dikmen",
      heroTextMobile:
        "Partner mi seçiyorsunuz, yeni bir pazara mı açılıyorsunuz, yoksa ürününüz bir türlü büyümüyor mu? Dışarıdan bakıp kararı sizinle birlikte veriyoruz. Fintech'ler, bankalar ve finansal ürün çıkaran şirketler için.",
    },
    heroVideo: {
      youtubeId: "Khy5smJWi6E",
      durationLabel: "1:31",
      buttonLabel: "1 dakikada fspark9",
      ariaLabel: "fspark9 tanıtım filmini izle, 1 dakika 31 saniye",
      title: "Finansal ürününüz ne zaman canlıda?",
      caption: "Ne zaman canlıdasınız?",
      closeLabel: "Kapat",
    },
    packages: {
      label: "01 · Paketler",
      title: "İki paket. Hangisine ihtiyacınız varsa.",
      note: "Fiyat sitede yok. 30 dakikalık görüşmeden sonra yazılı ve sabit teklif veriyoruz.",
      audienceLabel: "Kime:",
      outcomeLabel: "Size kalan:",
      items: packages.tr,
      retainer: {
        label: "AYRICA · AYLIK RETAINER",
        title: "Advisory",
        text: "Paketten sonra ya da tek başına, aylık olarak yanınızdayız. Düzenli görüşmeler, 1 iş günü içinde dönen mesaj hattı, göndermeden önce ikinci bir göz. İstediğiniz ay bırakırsınız.",
        ctaLabel: "Advisory için görüşelim",
      },
    },
    work: {
      label: "02 · İşler",
      heading: "Kuruldu ve çıktı.",
      allLinkLabel: "Tüm işler",
      featured: {
        slug: "insha",
        label: "insha · Sıfırdan Canlıya",
        heading: "Avrupa’nın ilk faizsiz dijital bankası. Sıfırdan kuruldu.",
        text: "Önerme, BaaS partnerleri, deneyim ve büyüme. Almanya’da solarisBank altyapısıyla ve Mastercard banka kartıyla canlıda.",
        // Copy TR'de rakamlar cümle olarak yazılmış; değer ve etiket
        // EN'deki bölünmeye göre ayrıldı (bkz. teslim notu).
        figures: [
          { value: "%300+", label: "2020 boyunca kullanıcı artışı" },
          { value: "65.000+", label: "Almanya’da kullanıcı" },
          { value: "6 ay", label: "canlıya çıkış" },
        ],
        linkLabel: "Vakayı okuyun",
        screens: [
          { src: "/assets/insha-screenshot-1.webp", alt: "insha uygulaması ana ekran" },
          { src: "/assets/insha-screenshot-2.webp", alt: "insha kart ekranı" },
        ],
      },
      rows: [
        {
          slug: "ruut",
          name: "RUUT",
          line: "Bir para transferi uygulamasının üzerine kurulan dijital banka. Artık İngiltere’de canlıda.",
          tags: "Sıfırdan Canlıya, Açılım",
        },
      ],
      alsoLabel: "Ayrıca",
      also: [
        { title: "Turkcell", text: "Paycell ve Financell, uluslararası açılım" },
        { title: "Albaraka", text: "Strateji" },
      ],
    },
    withMe: {
      label: "03 · Bizimle çalışınca",
      heading: "Para çikolata gibi satılmaz. Güvenle kazanılır.",
      text: "Adını kimsenin bilmediği ülkelerde bankalar kurduk. İnsanlar paralarını bize emanet etmeden önce ekip onların düğünlerine gitti. Onlarla mangal yaptık. Bu detayları size hiçbir sunum öğretemez.",
      points: [
        {
          title: "+10 yıllık yoğun tecrübe",
          text: "On yılı aşkın süredir fintech ve dijital bankacılık ürünleri kuruyoruz. Bu tecrübe size doğrudan geliyor.",
        },
        {
          title: "Aynı dertleri biz de yaşadık",
          text: "Yanlış partner, uyumdan geri dönen akış, sürekli kayan lansman tarihi. Hepsini bizzat yaşadık.",
        },
        {
          title: "Her kararın yanında bir öneri",
          text: "Net bir karar, gerekçesi ve bedeli. Yönetim kurulunuzun evet diyebileceği bir şey.",
        },
        {
          title: "Dışarıdan, ama içeriyi bilerek",
          text: "Ekibinize kimseyi sokmuyoruz. Dışarıdan bakıyor, kararı sizinle birlikte veriyoruz.",
        },
      ],
      portraitAlt: "Mehmet Burak Dikmen",
    },
    spark: {
      // Yayın tarihine göre yeniden eskiye (ilk kart büyük), en yeni üç. Sanity'deki sıralamayla aynı.
      cards: [
        {
          format: "Sektör raporu",
          number: "Nº 08",
          title: "Almanya bireysel bankacılık",
          line: "3,5 trilyon euro mevduat, iki faiz artışı, dört yeni yabancı banka. Almanya'da mevduat savaşının haritası.",
          date: "3 Ara 2026",
          linkLabel: "Raporu okuyun",
          href: {
            pathname: "/spark/[formatSlug]/[episodeSlug]",
            params: { formatSlug: "sektor-raporlari", episodeSlug: "almanya-bireysel-bankacilik" },
          },
        },
        {
          format: "Sektör raporu",
          number: "Nº 09",
          title: "İngiltere KOBİ bankacılığı",
          line: "Hesap artık bir uygulamada açılıyor. Kredi, kart ve defter hâlâ ayrı kapılarda.",
          date: "3 Ara 2026",
          linkLabel: "Raporu okuyun",
          href: {
            pathname: "/spark/[formatSlug]/[episodeSlug]",
            params: { formatSlug: "sektor-raporlari", episodeSlug: "uk-sme" },
          },
        },
        {
          format: "Sektör raporu",
          number: "Nº 07",
          title: "Türkiye katılım bankacılığı",
          line: "14 lisans, neredeyse aynı raf. Türkiye'de katılım bankalarını ürünle değil, arkalarındaki güçle okuyan bir harita.",
          date: "2 Ara 2026",
          linkLabel: "Raporu okuyun",
          href: {
            pathname: "/spark/[formatSlug]/[episodeSlug]",
            params: { formatSlug: "sektor-raporlari", episodeSlug: "katilim-haritasi" },
          },
        },
      ],
    },
  },
};
