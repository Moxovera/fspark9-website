# FSPARK9 · Proje Durumu

Projeye yeni başlayan (ya da araya giren) biri için tek durum kaynağı. Kalıcı kurallar `CLAUDE.md`'de.

**v2 CANLIDA (2026-09-24).** Site brief v4'e göre baştan kuruldu (The Ninth Slice markası), içerik tamamen Sanity'den geliyor, eski v1 kodu, şeması ve içeriği temizlendi.

Son güncelleme: 2026-12-04

---

## Kaynaklar

| Dosya | Ne |
|---|---|
| `_design/v2/fspark9-rebuild-brief-v4.md` | Rebuild brief'i: rotalar, tokenlar, Sanity şeması, hareket, SEO, kontrol listesi |
| `_design/v2/fspark9-site-copy-v2.md` | Tek metin kaynağı (EN ve TR), §6c SEO başlıkları, dilim haritası |
| `_design/v2/boards/*.dc.html`, `_design/v2/screens/*.png` | Görsel kaynak (board'lar). Metinde copy, görselde board kazanır |
| `fspark9-brandbook-v3.md` | Marka: renkler, fontlar, halka, kesim, hareket |
| `fspark9-legal-update-v2.md` | Privacy ve Cookies metin güncellemesi (uygulandı) |
| `_design/v2/logo/` | Logo paketi (wordmark, 9 sembolü, favicon, apple-icon) |

## Kilitlenmiş kararlar

- Next.js 15.5 App Router, TypeScript, Tailwind v4 (CSS-first, tokenlar `globals.css` `@theme inline`).
- next-intl 4, `localePrefix: 'as-needed'`: EN kökte, TR `/tr`. Pathname çevirileri `src/i18n/routing.ts`.
- Üç kök layout: `[locale]/layout.tsx` (site), `global-not-found.tsx` (dil bilmeyen 404), `(locked)/layout.tsx` (kilitli raporlar). Analytics ve Speed Insights üçünde de.
- Renkler: paper, ink, white, stone, rule, flare, dust, inkrule, ring, headrule, portrait. Bileşende hex yok. Canvas/OG gibi CSS değişkeni okuyamayan yerler için `src/lib/brandColors.ts`.
- Fontlar `next/font`: Epilogue (başlık, rakam), Hanken Grotesk (metin), Spline Sans Mono (etiket). latin-ext şart.
- Tek easing `--ease-brand`. Tüm hareketler reduced-motion'da kapalı.
- `/locked` (Fuzul raporu) kendi kök layout'u ve CSS'iyle (`locked-report.css`) duruyor, 2026-09-24'te tasarımı v2 markasına geçti (Paper/Ink/Stone/Flare, Epilogue/Hanken/Spline, kare köşeler, v2 logo). İçerik ve mantık değişmedi: metin ve DOM önce/sonra birebir aynı (tek fark iki eski logo `<img>`'inin yerini tek `<svg>` logonun alması). Rapor tek temalı (açık).
- `/locked/tahsildar` (2026-09-30): ikinci kilitli rapor, sadece TR, "birlikte çalışmak" sayfası yok (`workingTogether: false`, 404). Kaynak ve onaylı metin `docs/locked/tahsildar-report.html`. Metin `src/content/locked/tahsildar/tr.ts`, veri `data.ts`, bileşenler `components/locked/tahsildar/`, stil `tahsildar.css` (her seçici `.tsd` altında, Fuzul CSS'iyle çakışmıyor). Şifre Vercel'de `LOCKED_TAHSILDAR_PASSWORD`. Tek dilli istemcide şifre ekranında dil düğmesi yok, `?lang=` yok sayılıyor.
- Apex domain birincil: `fspark9.com`, `www` ondan yönleniyor (Vercel domain ayarı).
- NextStep etiketi sadece ana sayfada numaralı ("04 · Next step"), diğer sayfalarda numarasız.
- Dört hizmet ve /services 2026-12-04'te kalktı, yerine üç paket (Röntgen, Expansion, Advisory) ve Ücretsiz Ön Kontrol geldi. Eski adresler 301 ile `/#paketler`. Ayrıntı CLAUDE.md "Paketler ve Ücretsiz Ön Kontrol".

## Kullanıcı profili

- **Mehmet Burak Dikmen**: fspark9'un kurucusu, sitenin sahibi. Fintech ve dijital bankacılık danışmanlığı.
- Git kimliği: `Mehmet Burak Dikmen <mehmetburakdikmen@gmail.com>`. GitHub `Moxovera/fspark9-website`, Vercel'e bağlı.
- Türkçe çalışıyor. Teknik titizlik bekliyor: iddialar gerçek ölçümle (Playwright, canlı URL) doğrulanıyor.
- Metinleri Sanity Studio'dan kendisi düzenliyor.

## Veri akışı

- Sayfalar içeriği `src/sanity/lib/content.ts` yükleyicilerinden alıyor (`getChrome`, `getHome`, `getServicesIndex`, `getServicePages`, `getWorkPage`, `getCases`, `getAbout`, `getSparkHub`, `getSparkEpisodes`). Her biri tek sorguyla iki dili çekip `Record<Locale, T>` döndürüyor; `localize()` iki dilli alanları aktif dile indiriyor (TR boşsa EN).
- Legal, SEO, logo ve bölüm sayfası sorguları `src/sanity/lib/queries.ts`'te.
- ISR 60 saniye: Studio'da yayınlanan değişiklik en geç bir dakikada sitede.
- `src/content/*.ts` sitenin aynası: `npm run seed:v3` buradan Sanity'ye yazıyor, `npm run check:drift` Sanity'yi buna karşı alan alan karşılaştırıyor. Studio'da metin değiştirildikten sonra drift farkı normal: ya aynayı güncelle ya da farkı kabul et.
- Statik kalan (bilinçli): `/thank-you`, iki 404. `/book` artık `/?book=1`'e 301, randevu penceresi her sayfada.

## Sanity yapısı

Studio `/studio`, menü `src/sanity/structure.ts`:

- **Site settings** (tekil): header (Paketler linki), footer, randevu penceresi (calLink), Next step bloğu, yasal sekmeler, varsayılan SEO, OG görselleri (EN ve TR ayrı), logo.
- **Home** (tekil): açılış (Ön Kontrol düğmesi, vurgu kelimesi), 01 Packages bölüm metinleri, Work, With me, Spark metinleri. Spark kartları bölümlerden otomatik.
- **Packages**: üç paket belgesi (`package-rontgen`, `package-expansion`, `package-advisory`).
- **Ön Kontrol (Quick Check)** (tekil): pencere metinleri, üç tür × 5 alan × 10 soru, sonuç etiketleri ve eşikler.
- **Work**: Work page (tekil) ve vakalar (hikaye, rakamlar, kaynaklar, ekranlar, kadran dilimleri `slices`).
- **About** (tekil).
- **Spark**: hub ve bölüm sayfası etiketleri (tekil), formatlar (format sayfası metni dahil), bölümler. Bölüm durumu `published`, `coming` (listede linksiz satır, sayfası 404, sitemap'te yok) ya da `draft`. Bölümün hikâyesi "Story" sekmesinde: açılış, bölümler (her birinin kartı ve isteğe bağlı kararı), ara bölüm, dersler, son soru, sıradaki, kaynaklar. Metinde `[n]` kaynağa dipnot olur.
- **Legal pages** ×4.

Tekil belgeler Studio'da yeni oluşturulamıyor ve silinemiyor.

## Scriptler

| Komut | Ne yapar |
|---|---|
| `npm run seed:v3` | src/content'ten Sanity'ye yazar (görsellere ve bölüm bloklarına dokunmaz). `-- --dry` listeler |
| `npm run seed:paketler` | Paketler, Ön Kontrol ve yeni ana sayfa alanları. `-- --switch` canlının okuduğu metinler ve Spark'taki paket etiketleri. `-- --dry` listeler |
| `npx tsx --env-file=.env.local src/scripts/delete-old-services.ts` | Eski hizmet belgelerinin temizliği (2026-12-04'te çalıştı, tekrar gerekmez) |
| `npm run check:drift` | Sanity ile src/content'i alan alan karşılaştırır, fark varsa exit 1 |
| `npm run cleanup:v3` | v1'den kalan belgeleri ve referanssız görselleri listeler, `-- --confirm` ile siler |
| `npm run upload-og-image` | Çalışan bir sunucudan `/og` ve `/og?locale=tr`'yi alıp Site settings'e yükler |
| `npm run typegen` | Şema çıkarır ve sorgu tiplerini üretir (`src/sanity/types.ts`) |

## Açık işler

- **Spark bülteni (2026-10-24, staging'de, canlıya onay bekliyor).** Mantık: ayda bir mail (o ayın Spark'ları, kısa not), Kit'in kendi formuna düz HTML POST (TR ve EN ayrı form, `NEXT_PUBLIC_KIT_FORM_ACTION_TR` / `_EN`), API rotası ve Kit anahtarları yok. Yerler: ana sayfa Spark bölümündeki kart, Spark girişi, `/spark` altında sabit kutu (oturumluk kapatılır), her sayfanın footer şeridi `#bulten`, menüde "BÜLTEN" girişi, Son Gün sonunda sessiz satır. Teşekkür sayfaları EN `/newsletter-thank-you`, TR `/tr/bulten-tesekkurler` (Kit formunun yönlendirme adresi). Bileşenler `components/spark/newsletter/`. Metinler Sanity Spark → Newsletter (`--only=newsletter` yazıldı). Gizlilik metni (5. bölüm, Kit) `src/content/legal/privacy.ts`'te hazır ama Sanity'ye canlıya geçerken yazılacak (tam seed). Bekleyen: Kit'te iki form ve çift onay, form adreslerinin Vercel'e girilmesi, gerçek kayıt testi, `main`. Temizlik (canlıdan sonra): `homePage.spark` içinde kullanılmayan `heading`, `text`, `linkLabel`, `sparkFilm.homeButtonLabel`.
- **Spark film kartı (2026-10-19).** Spark sayfasının Ink açılışında 4:5 film kartı (400x500; sol sütunda bağlantı, "Spark", alt başlık), ana sayfa Spark bölümünde "Spark nedir? İzleyin" düğmesi (resim ve klip yok, `VideoModal` ana sayfada açılır). Önizleme `useClipPreview` ortak hook'uyla (`start: afterLoad`: sayfa `load` + boşta + görünür; 3g dahil yavaş bağlantıda, saveData ve reduced-motion'da hiç inmez). Poster `<canvas>` (img LCP adayı oluyordu). Dosyalar `public/video/spark-{preview,poster}-{tr,en}.*`, üretimi `docs/spark-film-check/build-clips.py` (kare 88 ile 135, 544x680). Sanity: Spark → Film sekmesi → **Spark film** (`youtubeIdTr`, `youtubeIdEn`, süre, düğme, aria, pencere başlığı, ana sayfa düğmesi, Kapat). Sadece metinleri yazmak: `npm run seed:v3 -- --only=spark-film` (kimliklere dokunmaz). Kimlik boşsa kart ve düğme yok (preview ve yerelde boş kimlik yerine test filmi). Kontrol kaydı `docs/spark-film-check/README.md`.
- **Paketler ve Ücretsiz Ön Kontrol (2026-12-04, canlıda).** Hizmet bölümleri, /services, dört hizmet sayfası, Services menüsü ve hizmetler halka videosu kalktı; ana sayfa: açılış, 01 Paketler, 02 İşler, 03 Bizimle çalışınca, Spark, 04 Sonraki adım. Sanity'den `servicePage` ×4 ve `servicesPage` silindi (yedek `backups/production-2026-12-04.tar.gz`), şema temizlendi. Spark'taki hizmet etiketleri pakete bağlandı. OG görselleri yeni başlıkla yüklendi. Bekleyen (Mehmet): Vercel'e `KIT_API_KEY` (Production ve Preview) ve redeploy, Kit'te `on-kontrol` etiketine bağlı sonuç maili otomasyonu, bülten yayınlarını "tüm aboneler" yerine form abonelerine göndermek (API ile eklenen kişiler aktif sayılıyor), gizlilik metnindeki Ön Kontrol paragrafının (6(1)(b), silinene kadar saklama) gözden geçirilmesi, anahtar girildikten sonra gerçek bir test kaydı. Vaka etiketlerindeki "Zero to Live" (İşler ve ana sayfa satırı) vakayı anlattığı için bırakıldı.
- **Ana sayfa tanıtım filmi (2026-10-17).** Açılış yeniden düzenlendi (FİNAL · Masaüstü / Telefon): halka 1440'ta 600px, merkezi x 1250 ve "Görüşme ayarla" satırına bağlı (video düğmesi her genişlikte butonla aynı hizada, CSS ile); telefonda portre en üstte. Bileşenler `components/home/HomeOpening.tsx`, `HeroVideo.tsx` (düğme, 4 sn sessiz önizleme, klibe bağlı ilerleme halkası), `components/ui/VideoModal.tsx` (youtube-nocookie, tıklamadan sonra; About ve Spark da kullanabilir). Klipler `public/video/hero-preview-{tr,en}.{mp4,webm,jpg}`, üretimi `docs/hero-video-check/clip/build-clips.py` (ham çekimlerin 30 fps kopyası + filmin renk eşleme ve grade'i). Sanity: Home → Opening sekmesi → **Hero video** (`youtubeIdTr`, `youtubeIdEn`, süre, etiketler, önizleme altyazısı) ve Opening içinde `heroTextMobile`, `showProof`, `bankCount`, `bankCountLabel`, `proofCase` (insha; 2. ve 3. rakam), `proofUsersLabel`, `proofLiveLabel`. Sadece bu alanları yazmak: `npm run seed:v3 -- --only=home-hero` (YouTube kimliklerine dokunmaz; tam seed de onları korur).
  - **Kimlik boşsa** o dilde düğme, halka izi ve önizleme yok. Preview ve yerelde (canlıda asla) boş kimlik yerine test filmi (Big Buck Bunny, `HERO_VIDEO_PREVIEW_ID` `src/sanity/lib/content.ts`), `check:drift` bunu boş sayar. Burak kimlikleri girince kendiliğinden devreden çıkar; ayna `src/content/home.ts` `heroVideo.youtubeId` güncellenmezse drift farkı normal.
  - LCP: mobilde portre (ana sayfa portresi %1 opaklıktan belirir; 0'dan belirseydi Chrome onu saymıyor, sonradan beliren klip LCP oluyordu), masaüstünde başlık.
  - Privacy paragrafı taslak: `docs/privacy-youtube-draft.md` (Burak onaylayacak, yayında değil).

- **On the Radar arşivde (2026-12-03).** Format siteden şimdilik kaldırıldı; Spark'ta iki format kaldı (Son Gün, Sektör raporları). Sanity'de silinmedi: `sparkFormat-on-the-radar` status `archived` (hub sorgusu `status != "archived"` ile dışlar), `sparkEpisode-on-the-radar-01` status `draft`. Kod tamamen çıktı (radar bileşenleri, `layout: radar`, `radarBody` alanı, seed/drift adımları); `/spark/on-the-radar/*` ve TR karşılığı geçici olarak `/spark`'a yönlenir (`next.config.ts`). Geri getirmek için 7d74fe5 commit'indeki radar kodu (`components/spark/radar`, `src/content/radar/finmid.json`, `spark-radar.ts`, `lib/radar.ts`, `sparkEpisodeRadar.ts`) geri alınır, format `live`, bölüm `published` yapılır.
- **Son Gün Nº 04 Yolt (2026-10-07).** Prompt, metin ve prototip `Spark/Yolt/`. Slug `04-yolt` (Nuri ve Fidor deseni; prompttaki `yolt` yerine), şablon Fidor'unki (`story`, kart yok, `dayClock`). Ayna `src/content/spark-yolt.ts` prototipten üretildi, her cümle metin dosyasına karşı doğrulandı. Sanity belgesi `sparkEpisode-the-last-day-04`. Önizleme: `npm run seed:v3 -- --only=yolt`; canlıya çıkış (kod main'de deploy olduktan sonra): `npm run seed:v3 -- --only=yolt --publish-yolt`, ardından `check:drift`. Ana sayfa aynası en yeni üç kartı tutar (Yolt, Bauspar, Fidor); seed'deki Bó ve Nuri `cardLine` aramaları kart aynada yoksa Sanity değerine dokunmaz.
- **Son Gün Nº 07 Xinja Bank (2026-10-27).** Doğrudan canlı (`main`), Yolt deseni. Prompt, metin ve prototip `Spark/ther last day/xinja/`. Slug `07-xinja`, şablon Yolt'unki (`story`, kart yok, `dayClock`). Ayna `src/content/spark-xinja.ts` derleyiciden olduğu gibi alındı. Sanity belgesi `sparkEpisode-the-last-day-07`. Canlıya çıkış (kod deploy olduktan sonra): `npm run seed:v3 -- --only=xinja --publish-xinja`, ardından `check:drift`. Ana sayfa aynası en yeni üç kartı tutar (Xinja, DORA, finmid).
- **Sektör raporları Nº 03 PSD3, PSR ve FiDA (2026-10-27).** Doğrudan canlı (`main`). Referans `Spark/sector reports/fspark9-sector-report-psd3-fida-v1.html` ve TR eşi; metin bir betikle (HTML ve JS dizileri) birebir çıkarıldı, iki dil yan yana `src/content/sector/psd3-fida.json` (sarmalayıcı `src/content/spark-psd3.ts`). Slug `psd3-fida`, şablon `layout: psd3` (`components/spark/report/psd3/`), Sanity belgesi `sparkEpisode-sector-reports-psd3-fida`. Yeni alan `sparkEpisode.cardLinkLabel` (ana sayfa kartında "Read the report"). Ana sayfa kartlarında aynı gün yayınlananlarda en son oluşturulan büyük kartta (`_createdAt desc`): PSD3, Xinja, DORA. Yazmak için sadece `seed:v3 -- --only=psd3-fida [--publish-psd3-fida]`, ardından `check:drift`. Rebuild etiketi Stone (markada amber yok).
- **Sektör raporları Nº 04 KYC ve KYB (2026-11-02).** Doğrudan canlı (`main`). Referans `Spark/sector reports/fspark9-sector-report-kyc-kyb-v1.html` ve TR eşi (promptun dediği `Spark/Sector-kyc-kyb/` yerine); metin bir betikle (HTML ve JS dizileri) birebir çıkarıldı, iki dil yan yana `src/content/sector/kyc-kyb.json` (sarmalayıcı `src/content/spark-kyc.ts`). Slug `kyc-kyb`, şablon `layout: kyc` (`components/spark/report/kyc/`, PSD3'ün metin, sekme ve kaynak parçalarını kullanıyor; bölüm menüsü yok), Sanity belgesi `sparkEpisode-sector-reports-kyc-kyb`. Yazmak için sadece `seed:v3 -- --only=kyc-kyb [--publish-kyc-kyb]`, ardından `check:drift`. Ana sayfa aynası: KYC, PSD3, Xinja.

- **Lead sayfası, İngiltere KOBİ raporu PDF'i (2026-11-19).** Doğrudan canlı (`main`). EN `/uk-sme`, TR `/tr/uk-sme`; metin `src/content/uk-sme-lead.ts` (referans `Spark/sector reports/PDF versions/fspark9-uk-sme-lead-assets/`, statik, Sanity'de değil), bileşenler `components/lead/`, PDF ve görseller `public/reports/`, OG `public/og/`. Menü, randevu çubuğu ve bülten kutusu `ChromeGate` ile bu sayfada yok. Gönderim tarayıcıdan (`lib/lead.ts`): her lead sadece aynı Kit formuna (`fields[source]`, `fields[lead_form]`, `fields[lead_lang]`, `fields[spark_consent]`, `fields[utm_*]`; Kit'te bu özel alanlar yoksa yok sayılır). Kit onay maili gider, PDF onayı beklemez. Transactional e-posta yok. Olaylar Vercel Analytics: `lead_page_view`, `lead_submit`, `lead_pdf_download`, `lead_sticky_click`.
- **Lead sayfası, Türkiye katılım bankacılığı raporu PDF'i (2026-12-03).** Doğrudan canlı (`main`). EN `/katilim-haritasi`, TR `/tr/katilim-haritasi`; metin `src/content/katilim-haritasi-lead.ts` (yama ve referans `Spark/sector reports/pdf-katilim/`, statik, Sanity'de değil), bileşenler `/uk-sme` ile ortak (`components/lead/`, görsel öneki `assetPrefix`, Kit kaynağı `source`, sürüm `assetVersion` sayfa içeriğinden; boşsa UK değerleri). PDF'ler (`fspark9-spark-07-katilim-haritasi-{en,tr}.pdf?v=1`) ve görseller (`lp-katilim-{locale}-*`) `public/reports/`, OG `public/og/og-katilim-haritasi-{en,tr}.jpg`. Kit kaynağı `leadmagnet-katilim-haritasi`. `ChromeGate` ve sitemap'te. Rapor sayfasında kısa versiyonun altına PDF linki (`KatilimEpisode`, etiket lead içerik dosyasından).
- **Nº 06 PDF düzeltmesi, bilanço rakamları banka geneli (2026-11-24).** Brief `Spark/sector reports/PDF versions/updated/fspark9-uk-sme-fix-whole-bank-claude-code-prompt.md`. Lead sayfası (`/uk-sme`): hook, TR meta açıklaması ve galeri 04 metni, yeni PDF'ler (aynı ad), ldr, players ve OG görselleri. PDF linkleri ve `og:image` `?v=2` taşıyor (`lib/lead.ts` `LEAD_ASSET_VERSION`). Rapor sayfası düzeltmesi `staging` dalında (rapor henüz canlıda değil).
- **Sektör raporları Nº 05 Almanya KOBİ bankacılığı (2026-11-06).** Doğrudan canlı (`main`). Kaynak taslak `Spark/sector reports/Almanya SME Bankacılığı Pazarı Sektör Raporu (İlk Taslak).md` (14 bölüm); sayfa 7 durak, tek soru: hesap ile kredi arasındaki köprüyü kim kuracak. Metin iki dilde yeniden yazıldı (EN çeviri değil), `src/content/sector/de-sme.json` (sarmalayıcı `src/content/spark-sme.ts`). Slug iki dilde `de-sme` (ayrı slug NEXT_LOCALE çereziyle 404 veriyordu), şablon `layout: sme` (`components/spark/report/sme/`: iki sayaç, kayan şerit, harita + Flare dilim + Qonto düğmesi, hesap ücreti hesaplayıcısı, Kaan'ın 30 ayı, ayna, takvim, sekiz boşluk, fspark9 notu), Sanity belgesi `sparkEpisode-sector-reports-de-sme`, ilk oluşturulurken `gated: true` (kapı hesap ücretinden itibaren). Yorum cümleleri `reading` alanında, sayfada "Bizim okumamız" işaretiyle. Çıkarılanlar: müşteri ve aday adları, Reddit notları, "bilinen sınırlar", iç notlar, Helaba/IKB, solarisBank %75. Yazmak için sadece `seed:v3 -- --only=de-sme [--publish-de-sme]`, ardından `check:drift`. Ana sayfa aynası: SME, KYC, PSD3. `tsconfig.json` `exclude`'a `Spark` eklendi (izlenmeyen referans klasöründeki .ts dosyası yerel build'i kırıyordu).
- **Nº 05 Almanya KOBİ eki, mevduat ve boşluk durakları (2026-12-01).** Doğrudan canlı (`main`). Kaan'dan sonra iki yeni durak: 05 Mevduat nerede duruyor (100 jeton, `SmeDeposits`; ülke anahtarı, banka sekmeleri, N26 ve Starling alt anahtarı) ve 06 Boşluğu kim dolduruyor (üç sayaç `SmeCounts`, logaritmik tutar merdiveni `SmeLadder`, kim kimi aldı, İngiltere bloğu ve paranın yolu `SmeMoneyPath`). Eski 05-07 artık 07-09. Harita Qonto düğmesi "aldı" oldu, Kaan kapılarının son cümlesi, özete dokuzuncu madde, nota dördüncü soru. Yeni kaynaklar listenin sonunda iki grup ([37]-[69]; Y10 mevcut [24] ile aynı adres, onu kullanıyor), iki adresli kaynaklar `also`. Gövde alanları yoksa iki durak çizilmez (deploy ile seed arası). Yazmak: `seed:v3 -- --only=de-sme --publish-de-sme`.

- **Sektör raporları Nº 07 Türkiye katılım bankacılığı haritası (2026-12-02).** Doğrudan canlı (`main`); Nº 06 İngiltere KOBİ taslağına ayrılı olduğu için 07. Metin `Spark/sector reports/katilim-haritasi/sektor-raporu-katilim-haritasi-icerik-tr-en.md`'den birebir, iki dil yan yana `src/content/sector/katilim-haritasi.json` (sarmalayıcı `src/content/spark-katilim.ts`), slug iki dilde `katilim-haritasi`, şablon `layout: katilim` (`components/spark/report/katilim/`: kabarcık haritası + sahip sayacı + birleşme, büyüme grafiği, filtreli zaman çizelgesi, dört küme, Bankanı kur, köprü anahtarı, Elif ve Kerem, beş açılır kart), Sanity belgesi `sparkEpisode-sector-reports-katilim-haritasi`, ilk oluşturulurken `gated: true` (kapı 01'den sonra). Yazmak için sadece `seed:v3 -- --only=katilim-haritasi [--publish-katilim-haritasi]`, ardından `check:drift`. Ana sayfa aynası: Katılım, SME, KYC.
- **Sektör raporları Nº 08 Almanya bireysel bankacılık (2026-12-03).** Doğrudan canlı (`main`); 06 İngiltere KOBİ taslağında, 07 Katılım'da olduğu için 08. Metin `Spark/sector reports/almanya-bireysel/sektor-raporu-almanya-bireysel-icerik-tr-en.md`'den birebir, iki dil `src/content/sector/almanya-bireysel-bankacilik.json` (sarmalayıcı `src/content/spark-retail.ts`), slug iki dilde `almanya-bireysel-bankacilik`, şablon `layout: retail` (`components/spark/report/retail/`: cephe hattı haritası, iki çizgi, vitrin/vitrin arkası çubukları, sadakat hesaplayıcısı, kamplar, merdiven, ürünler, filtreli zaman çizelgesi, Elif'in telefonu, şikâyet anahtarı, açılır kartlar), Sanity belgesi `sparkEpisode-sector-reports-almanya-bireysel-bankacilik`, `gated: true` (kapı 01'den sonra). Ana checkout'ta başka işin commit'lenmemiş değişiklikleri olduğu için worktree'den `main`'e itildi. Yazmak için sadece `seed:v3 -- --only=almanya-bireysel-bankacilik [--publish-almanya-bireysel-bankacilik]`, ardından `check:drift`. Ana sayfa aynası: German retail, Katılım, SME.
- **Sektör raporları Nº 09 İngiltere KOBİ bankacılığı (2026-12-03).** `staging`'deki taslak (a530d84, banka geneli etiketleri 6e470cd) `main`'e alındı, Nº 06 yerine Nº 09 (07 ve 08 dolu). Şablon `layout: uksme` (`components/spark/report/uk/`), metin `src/content/sector/uk-sme.json` (sarmalayıcı `src/content/spark-uk.ts`), slug iki dilde `uk-sme`, Sanity belgesi `sparkEpisode-sector-reports-uk-sme`, `gated: true` (kapı 02 Oyuncular'dan sonra). Yayın tarihi 2026-12-03, veriler 19 Kasım 2026 itibarıyla. Yazmak için `seed:v3 -- --only=uk-sme [--publish-uk-sme]`, ardından `VERCEL_ENV=production npm run check:drift`. Ana sayfa aynası: UK SME, German retail, Katılım. PDF kapağı ve `/uk-sme` lead sayfası hâlâ Nº 06 diyor.

- **Sektör raporları Nº 06 İngiltere KOBİ bankacılığı (2026-11-19, staging).** Henüz canlı değil: sadece `staging`, Sanity belgesi `sparkEpisode-sector-reports-uk-sme` `status: draft` + `previewLive: true` + `gated: true` (canlı kod draft'ı okumaz; staging yayındaki gibi gösterir). Prompt `Spark/sector reports/spark-uk-sme-claude-code-prompt.md`, metin `spark-uk-sme-icerik-tr-en.md`, referans `spark-uk-sme.html`; metin referansın DATA'sından betikle çıkarıldı, her cümle metin dosyasına karşı doğrulandı (tek düzeltme: OakNorth vergi öncesi kâr £222m, metin dosyası kazandı). İki dil yan yana `src/content/sector/uk-sme.json` (sarmalayıcı `src/content/spark-uk.ts`). Slug iki dilde `uk-sme`, şablon `layout: uksme` (`components/spark/report/uk/`: oyuncular, harita + bilanço ortak seçim, puan tablosu, 06 ile 11 ortak bloklar, para sütunları, Dan'in dört yılı, ayna, takvim, yedi boşluk, not, bölüm bölüm 153 kaynak). Kapı Nº 05'inki, 02 Oyuncular'dan itibaren. Grup renkleri `globals.css` `--group-*` (sitede 6'lı kategori seti yoktu, referanstan). Özetin altında `/uk-sme` PDF sayfasına sessiz satır. Yazmak: `seed:v3 -- --only=uk-sme`; canlıya çıkış (main onaylandıktan ve deploy bittikten sonra): `--only=uk-sme --publish-uk-sme`, `LIVE_EPISODE_IDS`'e ekle, ardından `check:drift`.

- **Son Gün Nº 03 Fidor Bank canlıda (2026-10-02).** Prompt `Spark/Fidor/son-gun-fidor-claude-code-prompt.md`, metin `Spark/Fidor/son-gun-fidor-icerik-tr-en.md`, prototip `Spark/Fidor/son-gun-fidor.html` (kopyası `_design/v2/boards/son-gun-fidor.html`). Slug `03-fidor`, şablon `story` (Bó'nunki) ama kart yok: `dayClock` doluysa yandaki kartın yerine gün saati, açılışta kartın yerine çerçeve gün sayısı (`hero.figure`). Yeni isteğe bağlı alanlar: `hero.figure/figureLabel`, `dayClock`, kartta `progress/barDay`, `note`, `lastDay`, `finalQuestion.lead`; `interlude` ve `next` artık isteğe bağlı. Ayna `src/content/spark-fidor.ts` (prototipten çıkarıldı, her cümle metin dosyasına karşı doğrulandı).
  - Önizleme: Sanity'de `status: draft` + `previewLive: true`. Canlı kod draft'ı hiç okumuyor (coming gibi linksiz satır da yok); staging kodu `draft` ya da `coming` + `previewLive`'ı yayındaki gibi gösteriyor.
  - Sadece Fidor belgesini yazmak: `npm run seed:v3 -- --only=fidor`. Canlıya çıkış (main onaylandıktan sonra): `npm run seed:v3 -- --only=fidor --publish-fidor`, ardından `check:drift`.

- **Son Gün Nº 02 Nuri canlıda (2026-09-29).** Brief `Spark/Nuri/son-gun-02-nuri-claude-code-brief-v2.md`, metin `Spark/Nuri/son-gun-02-nuri-metin-tr-en-v2.md`, prototip `_design/v2/boards/son-gun-02-nuri-v2.html`. Bölümün ikinci şablonu var: `sparkEpisode.layout` story (Bó) ya da decisions (Nuri, `components/spark/decisions/`). Okur cevabı tarayıcıdan doğrudan Web3Forms'a gidiyor (sunucu yok); anahtar `.env.production`'da (commit'li, herkese açık, tasarım gereği; Vercel'de aynı adla tanımlanırsa o geçerli). Anahtar yoksa gönder düğmesi gizli. OG görseli `/og/episode?slug=02-nuri&locale=tr`.
  - Sonraki bölümler için ön izleme: Sanity'de `status: coming` + `previewLive: true` bölümü sadece preview (staging) ve yerelde yayındaki gibi gösterir (`src/sanity/lib/preview.ts`, `VERCEL_ENV`). Şerit artık bölüm adı taşımıyor (format satırları), canlıya çıkışta değişmesi gerekmiyor.
  - Canlıya çıkış yapıldı: `main` 9dc362c, ardından `npm run seed:v3 -- --only=spark --publish-nuri`; `check:drift` temiz.

- **Son Gün v3 canlıda (2026-09-26):** format sayfası ve Bó yeniden tasarlandı (brief `_design/v2/claude-code-son-gun-v3.md`, prototip `_design/v2/boards/son-gun-01-bo-v3.html`). Eski mekanikler, gün saati, cetvel, localStorage ve Day 573 içeriği koddan, eski alanlar Sanity'den silindi (`cleanup:v3 --confirm --fields-only`). v1'den kalan 3 belge ve referanssız görseller hâlâ duruyor (aşağıdaki madde).
- Sadece Spark belgelerini yazmak için `npm run seed:v3 -- --only=spark`; tam seed Studio'daki düzenlemeleri aynadan ezer, önce `check:drift` temiz olmalı.
- `npm run cleanup:v3 -- --confirm`: v1'den kalan 3 belge (eski ana sayfa, taslağı, storyPage) ve referanssız görseller. Geri alınamaz; yedek alındı (Sanity'nin JSON dökümü).
- Search Console: sitemap gönderimi, ana sayfa, dört hizmet, `/work`, `/about`, `/spark` (EN ve TR) için indeksleme isteği; bir hafta sonra Pages raporu.
- Rich Results Test: her şablon için (Service, Article, Person, BreadcrumbList).
- Lighthouse mobil, canlı (2026-09-24): performans 95 ile 99; erişilebilirlik, best practices, SEO 100; CLS 0. LCP ana sayfada 2.2 sn, diğer sayfalarda 2.7 ile 2.9 sn (hedef 2.5 altı). Bir hafta sonra Speed Insights saha verisiyle bakılacak.
- Studio localhost'ta ve preview adresinde açılmıyor (CORS origin kayıtlı değil), fspark9.com/studio'da açılıyor. Gerekirse sanity.io/manage'dan `http://localhost:3000` eklenir.
- next-intl `setRequestLocale` her layout ve sayfada çağrılıyor; yoksa sayfalar dinamik render olur ve CDN önbelleğe almaz (v1'den beri böyleydi, düzeltildi).

## Bilinen ve kabul edilmiş

- Genel 404 `/tr/...` adreslerinde de `lang=en`: kök layout dili bilemiyor, iki dili birden gösteriyor.
- Birkaç büyük başlıkta satır kutuları 2 ile 8px üst üste biniyor: board'larla aynı (leading < 1).

## Çözülen hatalardan kalan dersler

- Tailwind v4'te `max-[Npx]:` N'i hariç tutuyor; eşiğin kendisi yazılır.
- next-intl typed pathnames: dinamik rotalarda `{ pathname, params }` nesnesi kullanılır, string değil.
- Üçüncü parti client-only bileşen (hook kullanan) server component'e doğrudan konmaz, küçük bir `"use client"` sarmalayıcıya alınır (`CalEmbed`).
- next/image optimizer yerel SVG'yi varsayılan olarak reddediyor; `dangerouslyAllowSVG` + kısıtlayıcı CSP `next.config.ts`'te. Görsel içeren her değişiklik production build ile denenir.
- Logo paketindeki `favicon.ico`'nun PNG'leri RGB'ydi, Next çözemedi; RGBA olarak yeniden üretildi.
- GROQ `*[_id == "x"]` typegen'de bütün belge tiplerinin birleşimini üretiyor; sorgulara `_type == "x"` filtresi eklenir.
- Unicode ok karakterleri mobilde emoji sunumuyla kalın çıkıyor; her ok inline SVG.
- next-intl varsayılan olarak HTTP `Link` başlığına hreflang yazıyor ve dile göre değişen slug'ları (Spark) bilmiyor; `alternateLinks: false`, hreflang sadece HTML ve sitemap'te.
