import type { KatilimCalcTagProps } from "@/types/content";

/** "Bizim hesabımız" etiketi: kaynaktan türettiğimiz rakamın yanında küçük mono çip. */
export default function KatilimCalcTag({ label }: KatilimCalcTagProps) {
  return (
    <span className="inline-block border border-current px-1.5 py-0.5 align-middle font-mono text-[10.5px] leading-[1.3] font-medium tracking-[0.08em] whitespace-nowrap text-stone uppercase in-[.on-ink]:text-dust">
      {label}
    </span>
  );
}
