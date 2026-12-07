# FSPARK9 · Repo Kuralları

Bu dosya repo kökünde durur. Claude Code her oturumda okur. Güncel durum ve açık işler `FSPARK9-DURUM.md`'de.

---

## Proje

Next.js 15 App Router + TypeScript + Tailwind v4 + Sanity CMS.
Tek repo, Vercel'de tek deploy. Sanity Studio `/studio` altında embed.

Diller: EN birincil (`/`), TR ikincil (`/tr`). `next-intl`, `localePrefix: 'as-needed'`.

---

## Tasarım kaynağı

- Brief: `_design/v2/fspark9-rebuild-brief-v4.md`
- Metin: `_design/v2/fspark9-site-copy-v2.md` (tek metin kaynağı, EN ve TR)
- Görsel: `_design/v2/boards/*.dc.html` ve `_design/v2/screens/*.png`
- Marka: `fspark9-brandbook-v3.md`

Metinde copy dosyası, görselde board kazanır. Copy'nin sessiz kaldığı yerde board'daki metin kullanılır.

Board'lar **Design Component** dosyası: tek dosyada şablon + `DCLogic` tabanlı JS sınıfı, tarayıcıda doğrudan açılıyor.

### DCLogic hakkında

**DCLogic'i port etme. Shim yazma. Taklit etme.** Sınıfın ne yaptığını oku, aynı davranışı React deyimleriyle yaz:

| DCLogic'te | Next.js'te |
|---|---|
| Sınıf alanı (state) | `useState`, `useRef` |
| Lifecycle metodu | `useEffect` |
| Şablon içi binding | JSX props |
| Event handler metodu | Bileşen içi fonksiyon |
| DOM sorgusu (`querySelector`) | `useRef` |

Doğrudan DOM manipülasyonu bırakılmayacak.

---

## Dönüştürme yöntemi: üç geçiş

Bir bölümü tek seferde bitirmeye çalışma. Her bölüm için sırayla:

**Geçiş A · Yapı.** JSX ve statik Tailwind sınıfları. Animasyon ve etkileşim yok.

**Geçiş B · Stil doğrulama.** Board'u yerel statik sunucu + Playwright ile gerçek tarayıcıda çalıştır, `getComputedStyle` ile hesaplanmış stil karşılaştırması yap; sadece kaynak kodu okumakla yetinme. 375px, 768px, 1440px.

**Geçiş C · Animasyon ve etkileşim.** Aşağıdaki kurallara göre, tek tek.

---

## Animasyon kuralları

Harici animasyon kütüphanesi **kurulmayacak**. Tek easing: `--ease-brand` (`cubic-bezier(0.2, 0.7, 0.2, 1)`). Her hareket `prefers-reduced-motion: reduce` altında kapalı.

### Scroll tetiklemeli reveal

`<head>`'deki bloklayıcı script `<html>`'e `js` sınıfı ekler, gizleme bu sınıfa bağlı (`.js .reveal`). JS kapalıysa içerik görünür. Observer tek hook'ta: `src/hooks/useReveal.ts`, sarmalayıcı `src/components/ui/Reveal.tsx`. Görünür olunca `unobserve`. Bölümler kendi observer'ını kurmaz.

Hareket sınıfları `globals.css`'te: `ring-draw`, `portrait-in`, `cut-wipe`, `dial-fill`, `dial-fill-result`, `marker-wipe`, `go-arrow`, `text-link-line`, `format-number`, `sheet-in-right`, `booking-backdrop`, `booking-window`, `story-card`/`story-face` (Son Gün kartı, dönüş), `story-mini`, `card-rise`, `decision-answer`, `decision-option`, `choice-reveal` (Nº 02 "Gerçekte", JS açıksa seçime kadar gizli), `clock-bar` (Nº 02 saatinin çubuğu), `story-clock-day`/`story-clock-bar` (Nº 03 Fidor, kartın yerine gün saati), `domino-fade` (Sektör raporu Nº 02 DORA, Domino), `phone-scene`/`phone-swap` (DORA, Elif'in telefonu). Ana sayfa tanıtım filmi (`components/home/HeroVideo.tsx`): `hero-portrait-in` (portre %1 opaklıktan belirir, LCP adayı kalsın diye), `hero-pill` (düğme bir kez gelir), `hero-progress`, `hero-clip` (önizleme klibi, bitince tek çapraz geçiş), `hero-caption`. Ana sayfa Paketler kartları (`components/home/PackageCard.tsx`): `pkg-card` (üzerine gelince 6px yükselir), `pkg-btn` / `pkg-btn-ink` (düğme -3px kayar, düz gölge). Ön Kontrol penceresi (`components/quick-check/QuickCheckModal.tsx`): `qc-backdrop`, `qc-window` (bir kez belirir), `qc-option` (cevap üzerine gelince Ink), `qc-bar` (ilerleme ve alan çubukları). Spark sayfası açılış film kartı (`components/spark/hub/SparkFilmCard.tsx`, önizleme akışı `hooks/useClipPreview.ts`): `film-poster` (poster canvas, LCP adayı olmasın), `film-clip`, `film-veil`, `film-play`, `film-circle`. Ana sayfa Spark bölümündeki film satırı (`components/spark/newsletter/SparkFilmRow.tsx`) ve Spark girişinin telefon satırı sıfır yük: tıklanınca `VideoModal` açılır, o zamana kadar YouTube isteği yok.

Son Gün bölüm sayfasındaki "kart hikâyeyi izler" gözlemcisi (`components/spark/episode/StoryTracker.tsx`) ve karar blokları şablonunun saati (`components/spark/decisions/ClockTracker.tsx`) reveal değil, sürekli durum izleme; bu yüzden useReveal'dan ayrı. DORA raporunda Elif'in telefonunun sahne gözlemcisi (`components/spark/report/dora/DoraStory.tsx`) da aynı sebeple ayrı; o rapor Reveal kullanmıyor (hareket sadece Domino ve telefonda). Almanya KOBİ raporunda Kaan'ın 30 ayının sabit şeridi (`components/spark/report/sme/SmeStory.tsx`) de aynı: hangi ayda olunduğunu izler. O raporun bir kez sayan sayaçları (`SmeTwins`, `SmeCounts`, Ay 30 geri sayımı) useReveal.ts'teki `useInView` ile aynı gözlemciyi kullanır; 05 mevduat durağının jetonları `sme-token` (görünür olunca ve her seçimde soldan sağa bir kez dolar), 06 merdiveninin çubukları `sme-bar` (bir kez uzar), paranın yolu `sme-path-step`/`sme-path-line`/`sme-path-result` (düğmeyle bir kez), haritadaki Qonto lisans satırı `sme-qonto-line`; sayfada sonsuz dönen tek şey kayan şerit. İngiltere KOBİ raporunun (Nº 09, `components/spark/report/uk/`) çubukları `uk-grow` (`hooks/useGrow.ts`, aynı `useInView` gözlemcisi; görünür olunca ve sekme değişince bir kez büyür, JS kapalıysa tam boy) ve Dan'in duraklarındaki `uk-appear` bir kez oynar; orada da sonsuz dönen tek şey kayan şerit. Ana sayfa önizlemesinin halkası da reveal değil: klibin `currentTime / duration` değerini requestAnimationFrame ile çizer, bir kez oynar, döngü yok.

### Canvas ya da mouse efekti eklenirse

Ayrı client component, `next/dynamic` ile `ssr: false`. `requestAnimationFrame` cleanup'ta `cancelAnimationFrame`. `devicePixelRatio` ölçeği, `ResizeObserver`, `{ passive: true }` dinleyiciler. Dokunmatik cihazda ve reduced-motion'da mount edilmez.

### Sticky

Sticky elemanın hiçbir atasında `transform`, `filter`, `perspective`, `will-change` ya da `overflow: hidden` olmaz; reveal sarmalayıcısı (translateY) sticky ataya konmaz. Scroll dinleyicisi gerekirse `{ passive: true }` + `requestAnimationFrame`; mümkünse `IntersectionObserver` ya da saf CSS.

---

## Kod kuralları

### Renk ve tipografi

Bileşende sabit hex kodu **yasak**. Renkler `globals.css` `:root` değişkenlerinden, Tailwind'e `@theme inline` ile bağlı:

```
paper · ink · white · stone · rule · flare · dust · inkrule · ring · headrule · portrait · track
```

Flare Paper üzerinde metin rengi olmaz (kontrast). CSS değişkeni okuyamayan yerler (OG görseli, canvas) `src/lib/brandColors.ts`'i kullanır; değerler `:root` ile birebir aynı tutulur.

Fontlar `next/font/google`, `src/lib/fonts.ts`: Epilogue (`font-display`, başlık ve rakam), Hanken Grotesk (`font-sans`, metin), Spline Sans Mono (`font-mono`, etiket). `latin-ext` şart (Türkçe). CDN link'i yok.

### Metin kuralları

Metinde uzun ve orta tire (—, –) yok. Unicode ok ya da sembol (`↗`, `→`) yok: her ok inline SVG, `src/components/icons` (24×24 viewBox, `stroke="currentColor"`, `strokeWidth` 1.8, yuvarlak uçlar). Gerekçe: U+2190–2199 okları bazı mobil tarayıcılarda emoji sunumuyla kalın çıkıyor, CSS ile düzeltilemiyor.

### Bileşen yapısı

```
src/
  app/[locale]/                → sayfalar (home, work, work/[slug],
                                 about, spark, spark/[formatSlug], spark/[formatSlug]/[episodeSlug],
                                 thank-you, impressum, privacy, cookies, terms)
  app/global-not-found.tsx     → dil bilmeyen 404 (kendi <html>'i)
  app/(locked)/                → kilitli müşteri raporları (kendi layout'u ve locked-report.css'i, v2 markası)
  app/og/                      → OG görseli (EN, ?locale=tr); og/episode?slug= bölüm görseli
  components/
    brand/                     → Dial, RingOutline, Logo, CutButton, GoButton, Label, CutHeadline ...
    chrome/                    → Header, MobileNav, Footer, MobileBookingBar
    blocks/                    → sayfalar arası bloklar (NextStep, PageOpening, PairAndResult ...)
    home/ quick-check/ work/ spark/ subpages/ booking/
    icons/  ui/  seo/  effects/
    locked/                    → sadece /locked
  hooks/
  types/content.ts             → tüm içerik ve props arayüzleri
  content/                     → Sanity içeriğinin statik aynası (seed ve drift kaynağı)
  sanity/                      → şema, Studio menüsü, sorgular, yükleyiciler
  scripts/                     → seed-v3, check-drift, cleanup-v3, upload-og-image
```

### Bileşen kuralları

- Bileşenler **props alır**. İçine metin gömülmez, tek bir sabit metin bile.
- Props tipleri `types/content.ts`'te. Bileşen kendi tipini oradan import eder, dosya içinde props arayüzü tanımlanmaz. (İç state ve context değer tipleri istisna.)
- Varsayılan Server Component. `'use client'` sadece animasyon, form ve etkileşim için, mümkün olan en küçük bileşene.
- Tekrarlanan yapılar tek bileşen + dizi.

### Veri akışı

Sayfa içeriği Sanity'den. Yükleyiciler `src/sanity/lib/content.ts`: tek sorguyla iki dili çekip `Record<Locale, T>` döndürür, `localize()` iki dilli alanları (`localeString`, `localeText`) aktif dile indirir. Sayfa `content[locale]` ile okur. Legal, SEO, logo ve bölüm sayfası sorguları `src/sanity/lib/queries.ts`'te. ISR 60 saniye.

- GROQ sorgularında tekil belgeler `*[_type == "x" && _id == "x"]` ile çekilir (sadece `_id` filtresi typegen'de bütün tiplerin birleşimini üretir).
- Şema değişince `npm run typegen`.
- `src/content/*.ts` aynadır: `npm run seed:v3` buradan Sanity'ye yazar, `npm run check:drift` Sanity'yi buna karşı alan alan karşılaştırır. İçerik şekli ya da eşleme kodu değiştiğinde ikisi de çalıştırılır.
- Statik kalan (bilinçli): `/thank-you` ve iki 404. Tekrar eden, düzenlenecek içerikleri yok.
- Görseller (vaka ekranları, isteğe bağlı portre, OG) sadece Sanity'de.

### Erişilebilirlik

- Her görselde anlamlı `alt`, dekoratifse `alt=""`.
- Açılır/kapanır her şey `<button>`, klavye ile çalışır. Diyaloglar `useDialogFocus` (odak tuzağı, Escape, kaydırma kilidi, odak iadesi).
- Odak halkası kaldırılmaz (2px Ink, Ink zeminde Paper).
- Kontrast WCAG AA, dokunma hedefi en az 44px, sayfa başına tek h1, başlık sırası atlanmaz.

---

## Spark bülteni (Kit)

Söz her yerde aynı: ayda bir mail, o ayın Spark'ları, istediğin an çık. Haftalık ifade yok.

Tek ortak form: `components/spark/newsletter/SparkSubscribe.tsx`, düz HTML form (`method="post"`, alan adı `email_address`), Kit formunun adresine POST eder; Kit betiği, API anahtarı, route handler, captcha ve honeypot yok. Adresler `NEXT_PUBLIC_KIT_FORM_ACTION_TR` ve `NEXT_PUBLIC_KIT_FORM_ACTION_EN` (Vercel; `lib/newsletter.ts` `kitFormAction`, her değişken düz yazılmalı), boşsa buton pasif. `variant`: `card` ana sayfa sarı kart, `inline-dark` Spark girişi, sabit kutu ve footer şeridi, `quiet` Son Gün sonu (`<details>`, betiksiz). Kit kayıttan sonra teşekkür sayfasına yönlendirir: EN `/newsletter-thank-you`, TR `/tr/bulten-tesekkurler` (`app/[locale]/newsletter-thank-you`, metin `content/thank-you.ts`, noindex, sitemap dışı). Onay mailindeki linke tıklayınca Kit'in yönlendirdiği ikinci sayfa: EN `/newsletter-confirmed`, TR `/tr/bulten-onaylandi` (`app/[locale]/newsletter-confirmed`).

Footer'ın her sayfadaki şeridi `id="bulten"` (`Footer.tsx`); header'daki "BÜLTEN" etiketi ve mobil menü satırı (`NewsletterMenuLink`, `lib/newsletter.ts` `jumpToNewsletter`) aynı sayfanın şeridine kayıp mail alanına odaklanır. `/spark` ve altındaki sayfalarda sabit kutu (`NewsletterBox`, layout'ta): kapatılınca o oturumda (sessionStorage) geri gelmez, başka süre yok; footer şeridi, randevu penceresi, mobil menü ve `VideoModal` (`ui/VideoOpenContext`) açıkken gizli. Telefonda kutu `MobileBookingBar`'ın üstüne `--booking-bar-h` (globals.css) ile oturur: çubuğun yüksekliği değişirse değişken de değişir. Hareket: `newsletter-box-in`. Global 404 (`global-not-found.tsx`) chrome'suz olduğu için bülten parçası yok.

Metinler Sanity Spark → Newsletter (`sparkSection.newsletter`, aynası `src/content/spark.ts`). Sadece bu metinleri yazmak: `npm run seed:v3 -- --only=newsletter`.

---

## Spark sektör raporları: bültenle açılan devam

Sektör raporu belgesinde `gated` (boolean, Studio: "Devamı bültenle açılsın", varsayılan kapalı; sadece report/dora/psd3/kyc düzenlerinde görünür). Hangi raporun kilitleneceğini Studio'dan seçilir, kodda rapor bazında bir şey yok. Açıkken sayfa `ReportGate` (`components/spark/gate/`) ile özetten sonrasını `GatedContent`'e sarar: Bauspar ve DORA'da `ReportNav`'dan sonrası, PSD3 ve KYC'de `#short` bölümünden sonrası. Metin HTML'de durur (arama motoru okur); kilit sadece görsel ve `.js` sınıfına bağlı (`globals.css`, `[data-gate]`): bulanık, 620px'e kırpık, seçilemez, `inert`. Kart ve şerit metinleri Sanity Spark → Newsletter'da `gate*` alanları (mirror `src/content/spark.ts`; yazmak: `npm run seed:v3 -- --only=newsletter`).

Okurun durumu `localStorage["fspark9_spark_reader"]`: `{ email, status: "pending" | "confirmed", since, reminders, snoozedUntil }` (`lib/sparkReader.ts`, `hooks/useSparkReader.ts`). Yok ya da depolama kapalıysa durum sorulmaz; kilit sadece depolama çalışıyor ve durum yokken görünür. Kilitli kart formu aynı Kit formuna `fetch` ile (`Accept: application/json`, alan `email_address`) arka planda gönderir, sayfa değişmez; Kit adresi CORS'a açık, route handler yok. Başarıda `pending` yazılır, yeni kayıt şeridi çıkar. "Zaten üyeyim" aynı formu gönderir ve doğrudan `confirmed` yazar, şerit yok. Düz HTML formlar (footer, sabit kutu, bölüm sonu) adresi sessionStorage'a bırakır; teşekkür sayfaları (`ReaderMark`) `pending`, `/newsletter-confirmed` `confirmed` yazar. Onay dönüşü: Kit'te onay sonrası adresi TR `https://fspark9.com/tr/spark?onay=1`, EN `https://fspark9.com/spark?confirmed=1`; `ConfirmReturn` (Spark girişi) durumu `confirmed` yapar, parametreyi `history.replaceState` ile siler ve bir kez onay şeridini gösterir. Hatırlatma (onay bekleyen okura kilitli raporda, `GateReminderStrip`): en fazla 3 ziyaret (oturum başına bir sayım), kapatılınca 14 gün yok, kayıttan 60 gün sonra yok. Sabit bülten kutusu (`NewsletterBox`) kayıtlı okura ve kilitli rapor açıkken hiç görünmez.

---

## Paketler ve Ücretsiz Ön Kontrol

Dört hizmet (servicePage, /services) 2026-12-04'te kalktı; eski adresler `next.config.ts`'te 301 ile `/#paketler` ve `/tr#paketler`'e gider. Ana sayfa açılışının başlığı (hero v2, 2026-12-06): TR "Hatayı pahalıya patlamadan görün.", EN "See the mistake before it gets expensive."; Flare kesim "pahalıya" / "expensive" (2026-12-07: önce "pahalıya patlamadan" idi; tek parça olduğu için başlık İngilizceden küçük kalıyordu, iki dil artık aynı boyda). Kesimden hemen önce bölünmez boşluk (\u00A0) varsa `CutHeadline` ve OG görseli önceki kelimeyi kesimle aynı satırda tutar. Ana sayfa sırası: açılış, 01 Paketler (`id="paketler"`, `lib/packages.ts` `PACKAGES_HREF`), 02 İşler, 03 Bizimle çalışınca, Spark, 04 Sonraki adım. Sitede fiyat ve proje süresi yazmaz.

Paketler v2 (2026-12-05): iki paket + Advisory retainer şeridi. Kartlar Sanity `package` belgeleri (`package-rontgen`, `package-expansion`, aynası `content/packages.ts`), 768px ve üstünde yan yana, altında alt alta, aralarında öne çıkarma yok. Advisory kart değil: kartların 28px altında tam genişlik sakin şerit (`components/home/PackageRetainer.tsx`; Paper, 2px Ink çerçeve, gölge ve hover yok, solda 36px konuşma simgesi, sağda randevu penceresini açan altı çizili bağlantı; 768px altında alt alta, simge gizli). Bölüm ve şerit metinleri homePage `packages*` ve `retainer*` alanlarında (aynası `content/home.ts`). `package-advisory` belgesi silindi (yedek `backups/production-2026-12-05.ndjson`). Paketler v3 (2026-12-06): kartın başlığı (h3) paket adı değil vaat, vurgulanacak kısmı `promiseHighlight` (vaatte birebir geçmezse vurgu yok, build'de uyarı; `lib/packages.ts` `splitPromise`); paket adı üst satırda küçük etiket ve kartın erişilebilir adı; "Size kalan" ayrı blok (etiketi homePage `packagesOutcomeLabel`, metinde ön ek yok), butonun hemen üstünde, iki kartta aynı hizada. Spark'taki eski hizmet etiketleri pakete bağlı: Zero to Live ve Embedded Finance Röntgen, Expansion & GTM Expansion, Product & Strategy Advisory (şerit); `service` slug alanları veri olarak duruyor, linkler `#paketler`.

Ön Kontrol'ün sitedeki adı 2026-12-05'ten beri "Ücretsiz Ön Röntgen" / "Free Pre-Röntgen" (kodda, tiplerde ve Kit etiketlerinde adı hâlâ quick-check / on-kontrol). Röntgen kartının butonunun altında ikinci seçenek (`package.secondaryCtaLabel`, varsa) aynı pencereyi açar. Ön Kontrol tekil `quickCheck` belgesinden (aynası `content/quick-check.ts`); açılış düğmesi, mobil alt çubuk ve sonuç ekranı aynı pencereyi açar (`QuickCheckProvider`, layout'ta). Puan A=2, B=1, C=0; düşük ≤ lowMax, orta ≤ midMax. Sonuç `POST /api/quick-check` ile Kit v4'e gider (`KIT_API_KEY`, sadece sunucuda, IP başına dakikada 5): `on-kontrol` ve `on-kontrol-{tür}` etiketleri, `quick_check_kind/total/weakest/locale` alanları. Bülten formuna eklemez; sonuç maili Kit otomasyonu.

Yazmak: `npm run seed:paketler-v3` (sadece v3 alanları), `npm run seed:paketler-v2` (iki paket, şerit alanları, başlık, SEO açıklaması, Advisory belgesinin silinmesi; `-- --dry` listeler). Ön Kontrol ve v1 alanları: `npm run seed:paketler`.

---

## Analytics

Vercel Web Analytics (`@vercel/analytics/next`) ve Speed Insights (`@vercel/speed-insights/next`). Üç ayrı kök HTML var ve üçünde de ikisi birden duruyor: `src/app/[locale]/layout.tsx`, `src/app/global-not-found.tsx`, `src/app/(locked)/layout.tsx`. Yeni bir kök HTML dosyası eklenirse oraya da eklenir.

---

## Çalışma düzeni

- **Tek istekte tek bölüm.** "Tüm tasarımı çevir" isteği kabul edilmeyecek.
- Her bölüm bitince `npm run build` ve `npm run lint`, hata varsa düzelt, sonra commit. Mesaj: `feat(section): hero`.
- Geliştirme `staging` dalında. Push sonrası Vercel preview linkinde kontrol edilir (SSO arkasında). `main` canlıdır, oraya sadece kullanıcının onayıyla geçilir.

## Bölüm tamamlama kontrol listesi

Bir bölüm "bitti" denmeden önce:

1. 375px, 768px, 1440px'te görsel kontrol (ara genişlikler 900 ve 1180 de).
2. Hiçbir eleman başka bir elemanın üzerine binmiyor, taşmıyor, kesilmiyor.
3. absolute/fixed her eleman üç genişlikte ayrı ayrı kontrol edilir.
4. `npm run build` ve `npm run lint` hatasız.
5. Görsel/medya içeren bölümlerde `npm run build && npm run start` ile gerçek production build test edilir, `npm run dev` yetmez (optimizer davranışı farklı).
6. Board ile yan yana karşılaştırılır.
7. İçerik ya da Sanity eşlemesi değiştiyse `npm run check:drift` temiz.
8. `/locked`'a dokunulmadıysa önce/sonra ekran görüntüleri aynı; dokunulduysa metin ve DOM önce/sonra aynı.

Bu maddeler geçmeden commit atılmaz, bölüm tamamlandı diye raporlanmaz.

## Yapılmayacaklar

- Harici animasyon kütüphanesi (framer-motion, GSAP, AOS)
- CSS-in-JS kütüphanesi
- Tasarımı "iyileştirmek". Tasarım kilitli, birebir uygulanır.
- `any` tipi
- `useEffect` içinde cleanup yazmadan dinleyici ya da döngü başlatmak
- Metni bileşen içine gömmek
