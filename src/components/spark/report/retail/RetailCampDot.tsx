import type { RetailCamp, RetailCampDotProps } from "@/types/content";

/** Kamp renkleri (prototip `campCol`): Kale Ink dolgu, Büyük özel Ink çerçeve, Direkt Stone, Uygulama Flare dolgu, Yabancı yeni gelenler Flare çerçeve. */
export const campFill: Record<RetailCamp, string> = {
  kale: "bg-ink",
  ozel: "border-2 border-ink bg-white",
  direkt: "bg-stone",
  app: "bg-flare",
  yeni: "border-[3px] border-flare bg-white",
};

/** Lejant ve çiplerdeki küçük kamp dairesi. */
export default function RetailCampDot({ camp, className = "size-3" }: RetailCampDotProps) {
  return <span aria-hidden="true" className={`inline-block flex-none rounded-full ${campFill[camp]} ${className}`} />;
}
