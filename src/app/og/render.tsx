import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/brandColors";
import { EIGHT_SLICES, slicePath } from "@/lib/dial";
import { getHome } from "@/sanity/lib/content";
import { LOGO_LETTERS, LOGO_NINE_BODY, LOGO_NINE_SLICE, LOGO_NINE_TRANSFORM } from "@/components/brand/Logo";
import type { Locale } from "@/types/content";
import type { ReactNode } from "react";

// OG görseli (brief v4 §11, referans _design/v2/fspark9-og-{en,tr}-v1.png):
// Ink zemin, Paper wordmark (logo dosyasının path'leri), sağda çizgi
// halka ve tek Flare dilim, ana sayfa başlığı ve kesim, altta mono satır.
// Fontlar görsel üretilirken sunucuda indiriliyor; ziyaretçinin
// tarayıcısına Google Fonts'tan hiçbir şey gelmiyor.

async function loadGoogleFont(family: string, weight: number) {
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}`)
  ).text();
  const match = css.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/);
  if (!match) throw new Error(`Could not resolve a truetype source for ${family} ${weight}`);
  return (await fetch(match[1])).arrayBuffer();
}

export async function renderOgImage(locale: Locale = "en") {
  const [epilogue, mono] = await Promise.all([loadGoogleFont("Epilogue", 800), loadGoogleFont("Spline Sans Mono", 500)]);
  const home = await getHome();
  const { headlineSentences, highlightWord: cutWord, eyebrowParts } = home[locale].opening;
  // Her cümle kendi satırında ve kelime kelime sarılıyor; cutWord son
  // geçtiği yerde tek parça Flare kesim (CutHeadline ile aynı kural).
  const cutIndex = cutWord ? headlineSentences.findLastIndex((sentence) => sentence.includes(cutWord)) : -1;
  type Token = { text: string; cut?: boolean; lead?: string; trail?: string };
  const lines: Token[][] = headlineSentences.map((sentence, i) => {
    const words = (text: string) => text.split(/\s+/).filter(Boolean).map((w) => ({ text: w }));
    if (i !== cutIndex) return words(sentence);
    const at = sentence.lastIndexOf(cutWord);
    // Bölünmez boşlukla bağlı önceki kelime kesimle tek parça (CutHeadline gibi).
    const glued = sentence.slice(0, at).match(/^([\s\S]*?)(\S+)\u00A0$/);
    const before = glued ? words(glued[1]) : words(sentence.slice(0, at));
    // Kesimin hemen ardındaki noktalama (boşluksuz) kesime yapışık kalır.
    const after = sentence.slice(at + cutWord.length);
    const trail = after.match(/^(\S+)([\s\S]*)$/);
    return [
      ...before,
      { text: cutWord, cut: true, lead: glued?.[2], trail: trail?.[1] },
      ...words(trail ? trail[2] : after),
    ];
  });
  const footer = [...eyebrowParts.slice(1), "fspark9.com"].map((p) => p.toLocaleUpperCase(locale === "tr" ? "tr-TR" : "en-GB"));

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", position: "relative", backgroundColor: BRAND.ink, fontFamily: "Epilogue" }}>
        <svg width="520" height="520" viewBox="0 0 100 100" style={{ position: "absolute", left: 800, top: 95 }}>
          {EIGHT_SLICES.map((i) => (
            <path key={i} d={slicePath(i, 50, 35)} fill="none" stroke={BRAND.ring} strokeWidth="0.6" />
          ))}
          <path d={slicePath(9, 50, 35)} fill={BRAND.flare} />
        </svg>
        <svg width="125" height="34" viewBox="0 -1577 7420 2014" style={{ position: "absolute", left: 64, top: 56 }}>
          <g fill={BRAND.paper}>
            {LOGO_LETTERS.map((d) => (
              <path key={d.slice(0, 12)} d={d} />
            ))}
          </g>
          <g transform={LOGO_NINE_TRANSFORM}>
            <path d={LOGO_NINE_BODY[0]} fill={BRAND.paper} />
            <path d={LOGO_NINE_SLICE} fill={BRAND.flare} />
            <path d={LOGO_NINE_BODY[1]} fill={BRAND.paper} />
          </g>
        </svg>
        <div style={{ position: "absolute", left: 64, top: 162, width: 730, display: "flex", flexDirection: "column", color: BRAND.paper, fontSize: 60, lineHeight: 1, letterSpacing: -2.7 }}>
          {lines.map((line, li) => (
            <div key={li} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", marginBottom: 2 }}>
              {line.map((token, ti) =>
                token.cut ? (
                  <div key={ti} style={{ display: "flex", alignItems: "center", marginTop: 2, marginBottom: 2, marginRight: 14 }}>
                    {token.lead && <div style={{ display: "flex", marginRight: 15, height: 62, alignItems: "center" }}>{token.lead}</div>}
                    <div style={{ display: "flex", height: 66, padding: "4px 4px 0 8px", backgroundColor: BRAND.flare, color: BRAND.ink, whiteSpace: "nowrap" }}>
                      {token.text}
                    </div>
                    <svg width="24" height="66" viewBox="0 0 24 66">
                      <polygon points="0,0 24,0 0,66" fill={BRAND.flare} />
                    </svg>
                    {token.trail && <div style={{ display: "flex", height: 62, alignItems: "center", marginLeft: -6 }}>{token.trail}</div>}
                  </div>
                ) : (
                  <div key={ti} style={{ display: "flex", marginRight: 15, height: 62, alignItems: "center" }}>
                    {token.text}
                  </div>
                ),
              )}
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 64, top: 558, display: "flex", gap: 30, fontFamily: "Spline Sans Mono", fontSize: 16, letterSpacing: "0.1em", color: BRAND.dust }}>
          {footer.map((part) => (
            <span key={part}>{part}</span>
          ))}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Epilogue", data: epilogue, weight: 800, style: "normal" },
        { name: "Spline Sans Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}

/** Paper wordmark, 9'un dilimi Flare (site OG görseliyle aynı yerde). */
function Wordmark() {
  return (
    <svg width="125" height="34" viewBox="0 -1577 7420 2014" style={{ position: "absolute", left: 64, top: 56 }}>
      <g fill={BRAND.paper}>
        {LOGO_LETTERS.map((d) => (
          <path key={d.slice(0, 12)} d={d} />
        ))}
      </g>
      <g transform={LOGO_NINE_TRANSFORM}>
        <path d={LOGO_NINE_BODY[0]} fill={BRAND.paper} />
        <path d={LOGO_NINE_SLICE} fill={BRAND.flare} />
        <path d={LOGO_NINE_BODY[1]} fill={BRAND.paper} />
      </g>
    </svg>
  );
}

async function frame(children: ReactNode) {
  const [epilogue, mono] = await Promise.all([loadGoogleFont("Epilogue", 800), loadGoogleFont("Spline Sans Mono", 500)]);
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", position: "relative", backgroundColor: BRAND.ink, fontFamily: "Epilogue" }}>
        <Wordmark />
        {children}
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Epilogue", data: epilogue, weight: 800, style: "normal" },
        { name: "Spline Sans Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}

/**
 * Spark bölümü OG görseli (bölüm sayfasının opengraph-image'ı): Ink
 * zemin, wordmark, mono etiket ("The Last Day · Nº 02"), büyük konu ve
 * sağda çerçeve rakam ve birimi ("7" · "years"; süre yazılı değilse gün
 * sayısı). Bölüm açılışıyla aynı dil.
 */
export async function renderEpisodeOgImage({ label, subject, figure, unit, locale }: {
  label: string;
  subject: string;
  figure: string;
  unit: string;
  locale: Locale;
}) {
  const upper = (text: string) => text.toLocaleUpperCase(locale === "tr" ? "tr-TR" : "en-GB");
  const mono = { fontFamily: "Spline Sans Mono", fontSize: 22, letterSpacing: "0.08em", color: BRAND.dust } as const;
  return frame(
    <>
      <div style={{ position: "absolute", left: 64, top: 220, display: "flex", flexDirection: "column" }}>
        <div style={{ ...mono, display: "flex" }}>{upper(label)}</div>
        <div style={{ display: "flex", marginTop: 18, maxWidth: 600, fontSize: subject.length <= 8 ? 200 : subject.length <= 16 ? 120 : 90, lineHeight: 0.95, letterSpacing: subject.length <= 8 ? -9 : -4, color: BRAND.paper }}>{subject}</div>
      </div>
      <div style={{ position: "absolute", left: 700, width: 436, top: 190, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
        <div style={{ display: "flex", fontSize: 280, lineHeight: 0.8, letterSpacing: -11, color: BRAND.ink, WebkitTextStroke: `3px ${BRAND.paper}` }}>
          {figure}
        </div>
        <div style={{ ...mono, display: "flex", marginTop: 20 }}>{upper(unit)}</div>
      </div>
      <div style={{ ...mono, position: "absolute", left: 64, top: 558, fontSize: 16, letterSpacing: "0.1em", display: "flex" }}>FSPARK9.COM</div>
    </>,
  );
}
