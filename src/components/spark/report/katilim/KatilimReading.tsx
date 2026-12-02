import SmeReading from "@/components/spark/report/sme/SmeReading";
import type { KatilimReadingProps } from "@/types/content";

/**
 * "Bizim okumamız" kartı: beyaz kart, Ink üst çizgi, içinde Almanya KOBİ
 * raporunun yorum işareti (SmeReading: Flare nokta, mono etiket, metin).
 */
export default function KatilimReading({ label, text, template }: KatilimReadingProps) {
  return (
    <div className="mt-[clamp(28px,4vw,44px)] max-w-[860px] border-t-2 border-ink bg-white p-[clamp(18px,3vw,28px)]">
      <SmeReading label={label} text={text} template={template} />
    </div>
  );
}
