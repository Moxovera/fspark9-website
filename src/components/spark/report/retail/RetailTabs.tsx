import type { RetailTabsProps } from "@/types/content";

/**
 * Prototipin altı çizili sekme satırı (`.tabs`): seçili sekme Ink yazı ve
 * 3px Ink alt çizgi. Dar ekranda satır kendi içinde yatay kayar. Ok
 * tuşları, Home ve End sekmeler arasında gezer (useTabs).
 */
export default function RetailTabs({ labels, index, idPrefix, setRef, onSelect, onKeyDown }: RetailTabsProps) {
  return (
    <div role="tablist" className="mb-7 flex overflow-x-auto overscroll-x-contain border-b border-rule [scrollbar-width:none]">
      {labels.map((label, i) => (
        <button
          key={label}
          ref={setRef(i)}
          type="button"
          role="tab"
          id={`${idPrefix}-tab-${i}`}
          aria-selected={i === index}
          aria-controls={`${idPrefix}-panel-${i}`}
          tabIndex={i === index ? 0 : -1}
          onClick={() => onSelect(i)}
          onKeyDown={(e) => onKeyDown(e, i)}
          className={`-mb-px min-h-12 flex-none border-b-[3px] px-4 py-3.5 text-[16px] font-bold whitespace-nowrap transition-colors duration-[240ms] ease-brand motion-reduce:transition-none ${i === index ? "border-ink text-ink" : "border-transparent text-stone"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
