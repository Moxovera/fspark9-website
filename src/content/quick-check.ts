import type { Locale, QuickCheckContent, QuickCheckQuestion } from "@/types/content";

/**
 * Ücretsiz Ön Kontrol penceresi (2026-12-04, paketler güncellemesi talimatı
 * §7.3 ve §7.4). Site bu metni Sanity'deki tekil `quickCheck` belgesinden
 * okuyor; bu dosya seed-paketler'in kaynağı ve check:drift'in
 * karşılaştırdığı ayna.
 *
 * Sorularda cevap, not ve ilk adım alanları şimdilik boş: boş cevaplar
 * varsayılan üçlüye (ui.answerA/B/C), boş not alan notuna düşer. Talimatın
 * tablosunda olmayan tek metin `firstStepLabel` (soruya ilk adım yazılınca
 * görünür).
 */
const q = (area: number, text: string): QuickCheckQuestion => ({ area, text });

export const quickCheck: Record<Locale, QuickCheckContent> = {
  en: {
    ui: {
      triggerLabel: "Free Röntgen Preview",
      eyebrow: "FREE RÖNTGEN PREVIEW · 10 QUESTIONS · 4 MINUTES",
      chooseTitle: "Which one are you?",
      chooseText: "You get 10 questions that fit your answer.",
      areasIntro: "In 10 questions we look at these 5 areas:",
      getTitle: "What you'll get",
      getItems: ["Your score in 5 areas", "Your 3 weakest spots", "A first step for each"],
      introNote: "If you're torn, pick the lower answer. No sign up.",
      startLabel: "Start",
      changeLabel: "Change choice",
      counter: "Question {n} of 10",
      answerA: "Yes",
      answerB: "Partly",
      answerC: "No, or I don't know",
      prevLabel: "Previous question",
      backLabel: "Back",
      weakestTitle: "YOUR 3 WEAKEST SPOTS",
      firstStepLabel: "First step:",
      emailLabel: "Send me the result and first steps",
      emailPlaceholder: "name@company.com",
      sendLabel: "Send",
      consentText: "We only use your email to send the result. We ask separately before adding you to the newsletter.",
      privacyLabel: "Privacy",
      successText: "Sent. Check your inbox in a few minutes.",
      errorText: "Couldn't send. Please try again.",
      resultCta: "Book a 30 min Röntgen call",
      restartLabel: "Start over",
      closeLabel: "Close",
    },
    kinds: [
      {
        key: "fintech",
        title: "Fintech",
        description: "Our product is live or being built",
        introTitle: "Röntgen Preview for fintechs",
        areas: [
          {
            name: "Market and position",
            note: "It's hard to choose where to go without knowing where you stand. In Röntgen we put numbers on your market and position.",
          },
          {
            name: "Competitors",
            note: "If you haven't lived your competitor's flow end to end, your customer sees the gap before you do.",
          },
          {
            name: "Customer journey",
            note: "A customer lost between sign up and first transaction is the most expensive customer you ever won.",
          },
          {
            name: "Partners and infrastructure",
            note: "A partner without an exit plan will one day decide for you. We lived this at insha.",
          },
          {
            name: "Growth and revenue",
            note: "Growing without knowing which product makes money can just mean growing the loss.",
          },
        ],
        questions: [
          q(0, "Can you describe your target customer in one sentence?"),
          q(0, "Do you know your market share and growth rate?"),
          q(1, "In the last 3 months, have you opened an account end to end in the apps of your 3 closest competitors?"),
          q(1, "Can you show with customer data where you beat your competitors?"),
          q(2, "Do you know how many of the customers who sign up make a first transaction?"),
          q(2, "Can a new customer open an account in under 10 minutes?"),
          q(3, "Could you switch your banking, identity verification or card partner within 6 months if you had to?"),
          q(3, "Do you have a written exit plan for every critical partner?"),
          q(4, "Is your revenue per customer higher than what it costs you to win one?"),
          q(4, "Do you know which product makes you the most money?"),
        ],
      },
      {
        key: "bank",
        title: "Bank",
        description: "We have a digital channel and want a better one",
        introTitle: "Röntgen Preview for banks",
        areas: [
          {
            name: "Digital experience",
            note: "If customers do in your branch what they do in minutes at a neobank, they've already made the comparison.",
          },
          {
            name: "Digital usage",
            note: "A customer who downloads the app and never uses it comes back to you every month as branch cost.",
          },
          { name: "Digital sales", note: "Every product you can't sell digitally is being sold in a competitor's app." },
          {
            name: "Back office operations",
            note: "A process that's digital in front and manual behind is both slow and expensive.",
          },
          { name: "Roadmap and budget", note: "An unranked digital budget goes to whoever asks the loudest." },
        ],
        questions: [
          q(0, "Can a new customer open an account in the app without visiting a branch?"),
          q(0, "In the last 6 months, have you compared your app side by side with at least one neobank?"),
          q(1, "Do more than half of your active customers use the app every month?"),
          q(1, "Do you know which tasks still bring customers to a branch or the call center?"),
          q(2, "Can you sell at least one product, such as a loan, card or savings, fully digitally?"),
          q(2, "Do you know the share of digital in your total sales?"),
          q(3, "Are requests from the app completed without manual handling behind the scenes?"),
          q(3, "Can you take a new digital feature live within 3 months?"),
          q(4, "Have you written down your digital priorities for the next 12 months in ranked order?"),
          q(4, "Can you measure the return of digital investments per customer?"),
        ],
      },
      {
        key: "company",
        title: "Company",
        description: "We want to add a financial product for our customers",
        introTitle: "Röntgen Preview for companies adding a financial product",
        areas: [
          {
            name: "Customer and need",
            note: "A product picked without knowing your customers' financial need ends up on the shelf.",
          },
          {
            name: "Product choice",
            note: "A financial product that doesn't grow your business only adds operational weight.",
          },
          {
            name: "Partners and infrastructure",
            note: "A partner picked from a single offer takes away your negotiating power in the first contract.",
          },
          {
            name: "Legal frame and risk",
            note: "If it isn't written down who carries the risk, the first problem customer sends the bill to you.",
          },
          {
            name: "Revenue model",
            note: "A product built without knowing what you earn per customer can lose more as it grows.",
          },
        ],
        questions: [
          q(0, "Do you know which financial need (payments, instalments, card, savings) your customers have with you?"),
          q(0, "Have you confirmed with a survey or a small test that customers would buy this product from you?"),
          q(1, "Can you describe the financial product you want to offer in one sentence?"),
          q(1, "Can you show with numbers how this product grows your business (basket size, loyalty, new revenue)?"),
          q(2, "Do you know which licensed partner you could offer this product with?"),
          q(2, "Have you put offers from at least two partners side by side?"),
          q(3, "Do you know whether you need your own licence for this product?"),
          q(3, "Is it clear who carries the risk if the product goes wrong (unpaid debt, fraud, complaints)?"),
          q(4, "Do you know what you will earn per customer from this product?"),
          q(4, "Have you calculated how many months it takes to earn back the setup and running costs?"),
        ],
      },
    ],
    resultLabels: {
      low: "Needs urgent care",
      mid: "Solid, but leaking",
      high: "In good shape, time to fine tune",
    },
    thresholds: { lowMax: 8, midMax: 14 },
  },
  tr: {
    ui: {
      triggerLabel: "Ücretsiz Ön Röntgen",
      eyebrow: "ÜCRETSİZ ÖN RÖNTGEN · 10 SORU · 4 DAKİKA",
      chooseTitle: "Siz hangisisiniz?",
      chooseText: "Seçiminize göre size uygun 10 soru gelir.",
      areasIntro: "10 soruda şu 5 alana bakacağız:",
      getTitle: "Sonunda göreceğiniz",
      getItems: ["5 alanda skorunuz", "En zayıf 3 noktanız", "Her biri için ilk adım"],
      introNote: "Arada kaldığınız soruda alttaki cevabı seçin. Kayıt yok.",
      startLabel: "Başla",
      changeLabel: "Seçimi değiştir",
      counter: "Soru {n} / 10",
      answerA: "Evet",
      answerB: "Kısmen",
      answerC: "Hayır ya da bilmiyorum",
      prevLabel: "Önceki soru",
      backLabel: "Geri",
      weakestTitle: "EN ZAYIF 3 NOKTANIZ",
      firstStepLabel: "İlk adım:",
      emailLabel: "Sonucu ve ilk adımları e-postama gönder",
      emailPlaceholder: "ad@sirket.com",
      sendLabel: "Gönder",
      consentText: "E-postanızı sadece sonucu göndermek için kullanırız. Bülten için ayrıca onay isteriz.",
      privacyLabel: "Gizlilik",
      successText: "Gönderildi. Birkaç dakika içinde e-postanızda.",
      errorText: "Gönderilemedi. Lütfen tekrar deneyin.",
      resultCta: "Röntgen için 30 dk konuşalım",
      restartLabel: "Baştan başla",
      closeLabel: "Kapat",
    },
    kinds: [
      {
        key: "fintech",
        title: "Fintech",
        description: "Ürünümüz canlıda ya da kurulma aşamasında",
        introTitle: "Fintech'ler için Ön Röntgen",
        areas: [
          {
            name: "Pazar ve konum",
            note: "Nerede durduğunuzu bilmeden nereye gideceğinizi seçmek zor. Röntgen'de pazarınızı ve konumunuzu rakamlarla çıkarıyoruz.",
          },
          {
            name: "Rakipler",
            note: "Rakibinizin akışını baştan sona yaşamadıysanız, farkı müşteriniz sizden önce görüyor.",
          },
          {
            name: "Müşteri yolculuğu",
            note: "Kayıt ile ilk işlem arasında kaybolan müşteri, en pahalıya kazandığınız müşteridir.",
          },
          {
            name: "Partner ve altyapı",
            note: "Çıkış planı olmayan partner, bir gün sizin yerinize karar verir. insha'da bunu yaşadık.",
          },
          {
            name: "Büyüme ve gelir",
            note: "Hangi ürünün para kazandırdığını bilmeden büyümek, kaybı büyütmek olabilir.",
          },
        ],
        questions: [
          q(0, "Hedef müşterinizi tek bir cümleyle tarif edebiliyor musunuz?"),
          q(0, "Pazardaki payınızı ve büyüme hızınızı biliyor musunuz?"),
          q(1, "Son 3 ayda en yakın 3 rakibinizin uygulamasında baştan sona hesap açtınız mı?"),
          q(1, "Rakiplerinizden hangi konuda daha iyi olduğunuzu müşteri verisiyle gösterebiliyor musunuz?"),
          q(2, "Kayıt olan müşterilerin kaçta kaçının ilk işlemi yaptığını biliyor musunuz?"),
          q(2, "Yeni bir müşteri hesabını 10 dakikanın altında açabiliyor mu?"),
          q(3, "Banka, kimlik doğrulama ya da kart partnerinizi gerekirse 6 ay içinde değiştirebilir misiniz?"),
          q(3, "Kritik her partneriniz için yazılı bir çıkış planınız var mı?"),
          q(4, "Müşteri başına kazancınız, bir müşteriyi kazanma maliyetinizden yüksek mi?"),
          q(4, "Size en çok para kazandıran ürünü biliyor musunuz?"),
        ],
      },
      {
        key: "bank",
        title: "Banka",
        description: "Dijital kanalımız var, daha iyisini istiyoruz",
        introTitle: "Bankalar için Ön Röntgen",
        areas: [
          {
            name: "Dijital deneyim",
            note: "Müşteri neobankada dakikalar içinde yaptığı işi sizde şubede yapıyorsa, karşılaştırmayı o çoktan yapmış demektir.",
          },
          {
            name: "Dijital kullanım",
            note: "Uygulamayı indirip kullanmayan müşteri, size her ay şube maliyeti olarak geri döner.",
          },
          { name: "Dijital satış", note: "Dijitalden satamadığınız her ürün, bir rakibin uygulamasında satılıyor." },
          { name: "Arka plan operasyon", note: "Önü dijital, arkası elle yürüyen bir süreç hem yavaş hem pahalıdır." },
          { name: "Yol haritası ve bütçe", note: "Sıralanmamış bir dijital bütçe, en yüksek sesle istenen projeye gider." },
        ],
        questions: [
          q(0, "Yeni bir müşteri şubeye gelmeden hesabını uygulamadan açabiliyor mu?"),
          q(0, "Uygulamanızı son 6 ayda en az bir neobankayla yan yana karşılaştırdınız mı?"),
          q(1, "Aktif müşterilerinizin yarısından fazlası uygulamayı her ay kullanıyor mu?"),
          q(1, "Müşterilerin hangi işler için hâlâ şubeye ya da çağrı merkezine geldiğini biliyor musunuz?"),
          q(2, "Kredi, kart ya da birikim gibi en az bir ürünü baştan sona dijitalden satabiliyor musunuz?"),
          q(2, "Dijitalden satılan ürünlerin toplam satıştaki payını biliyor musunuz?"),
          q(3, "Uygulamadan gelen talepler arka planda elle işlem görmeden tamamlanıyor mu?"),
          q(3, "Yeni bir dijital özelliği 3 ay içinde canlıya alabiliyor musunuz?"),
          q(4, "Önümüzdeki 12 ayın dijital önceliklerini sıralanmış olarak yazdınız mı?"),
          q(4, "Dijital yatırımların getirisini müşteri başına ölçebiliyor musunuz?"),
        ],
      },
      {
        key: "company",
        title: "Şirket",
        description: "Müşterilerimize finansal bir ürün eklemek istiyoruz",
        introTitle: "Finansal ürün eklemek isteyen şirketler için Ön Röntgen",
        areas: [
          {
            name: "Müşteri ve ihtiyaç",
            note: "Müşterinin sizinle yaşadığı finansal ihtiyacı bilmeden seçilen ürün, rafta kalan ürün olur.",
          },
          {
            name: "Ürün seçimi",
            note: "İşinizi büyütmeyen bir finansal ürün, size sadece yeni bir operasyon yükü getirir.",
          },
          {
            name: "Partner ve altyapı",
            note: "Tek teklifle seçilen partner, ilk sözleşmede pazarlık gücünüzü elinizden alır.",
          },
          {
            name: "Yasal çerçeve ve risk",
            note: "Riskin kimde kaldığı baştan yazılmazsa, ilk sorunlu müşteride fatura size gelir.",
          },
          {
            name: "Gelir modeli",
            note: "Müşteri başına ne kazanacağınızı bilmeden kurulan ürün, büyüdükçe zarar ettirebilir.",
          },
        ],
        questions: [
          q(0, "Müşterilerinizin sizinle yaşadığı finansal ihtiyacı (ödeme, taksit, kart, birikim) biliyor musunuz?"),
          q(0, "Müşterilerinizin bu ürünü sizden almak isteyeceğini bir anket ya da küçük bir testle doğruladınız mı?"),
          q(1, "Sunmak istediğiniz finansal ürünü tek cümleyle tarif edebiliyor musunuz?"),
          q(1, "Bu ürünün mevcut işinizi nasıl büyüteceğini (sepet, sadakat, yeni gelir) rakamla gösterebiliyor musunuz?"),
          q(2, "Bu ürünü hangi lisanslı partnerle sunabileceğinizi biliyor musunuz?"),
          q(2, "En az iki partnerden teklif alıp yan yana koydunuz mu?"),
          q(3, "Bu ürün için kendi lisansınızın gerekip gerekmediğini biliyor musunuz?"),
          q(3, "Ürün kötü giderse (ödenmeyen borç, dolandırıcılık, şikayet) riski kimin taşıyacağı belli mi?"),
          q(4, "Bu üründen müşteri başına ne kazanacağınızı biliyor musunuz?"),
          q(4, "Kurulum ve işletme maliyetinin kaç ayda geri döneceğini hesapladınız mı?"),
        ],
      },
    ],
    resultLabels: {
      low: "Acil bakım lazım",
      mid: "Sağlam ama sızdırıyor",
      high: "İyi durumda, ince ayar zamanı",
    },
    thresholds: { lowMax: 8, midMax: 14 },
  },
};
