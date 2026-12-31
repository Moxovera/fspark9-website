import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import type { PayFiguresProps } from "@/types/content";

/**
 * Sayı şeridi: açılışın dört sayısı (prototip `.figs`, Ink) ve bantlardaki
 * üç sayı (`.nfig`). Sayılar durağan; "→" inline SVG ok olur (Psd3Text).
 */
export default function PayFigures({ figures, template, variant }: PayFiguresProps) {
  const hero = variant === "hero";
  return (
    <div
      className={
        hero
          ? "relative grid grid-cols-1 border-t border-inkrule min-[481px]:grid-cols-2 min-[901px]:grid-cols-4"
          : "mt-2 mb-8 grid grid-cols-1 gap-6 min-[701px]:grid-cols-3"
      }
    >
      {figures.map((f, i) => (
        <div
          key={f.label}
          className={
            hero
              ? `min-w-0 border-b border-inkrule pt-[22px] pb-[18px] min-[481px]:mr-[22px] min-[481px]:border-b-0 min-[481px]:pr-[22px] min-[481px]:pb-0 ${i % 2 === 0 ? "min-[481px]:border-r" : ""} ${i < 3 ? "min-[901px]:border-r" : "min-[901px]:border-r-0"}`
              : "min-w-0 border-t border-rule pt-3.5"
          }
        >
          <div
            className={`font-display font-extrabold tracking-[-0.03em] ${hero ? "text-[clamp(28px,2.8vw,40px)] leading-[1.05] text-balance" : "text-[clamp(28px,3vw,40px)] leading-none whitespace-nowrap"}`}
          >
            <Psd3Text text={f.value} template={template} />
          </div>{" "}
          <p className={`mb-0 text-[14px] ${hero ? "mt-2.5 text-dust" : "mt-2 text-stone"}`}>
            <Psd3Text text={f.label} template={template} />
          </p>
        </div>
      ))}
    </div>
  );
}
