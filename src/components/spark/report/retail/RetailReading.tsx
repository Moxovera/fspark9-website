import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { RetailReadingProps } from "@/types/content";

/**
 * "Bizim okumamız" kartı (prototip `.view`): Ink üst çizgi, mono etiketin
 * önünde Flare kare, altında yorum. Paper bantta beyaz, beyaz bantta Paper.
 * `big`: 03'ün kutusu, bir kademe büyük, üst çizgi yerine Flare sol çizgi.
 */
export default function RetailReading({ label, text, template, big = false, onWhite = false }: RetailReadingProps) {
  return (
    <div
      className={`my-8 ${onWhite ? "bg-paper" : "bg-white"} ${big ? "border-l-[6px] border-flare px-[clamp(20px,3vw,36px)] py-[clamp(24px,3vw,32px)]" : "max-w-[820px] border-t-2 border-ink px-[clamp(20px,2.4vw,28px)] py-6"}`}
    >
      <p className="m-0 mb-2.5 flex items-center gap-2 font-mono text-[12px] leading-[1.4] font-medium tracking-[0.08em] uppercase">
        <span aria-hidden="true" className="size-[9px] flex-none bg-flare" />
        {label}
      </p>
      <p className={`m-0 ${big ? "text-[clamp(17px,1.6vw,19px)]" : ""}`}>
        <Psd3Text text={text} template={template} />
      </p>
    </div>
  );
}
