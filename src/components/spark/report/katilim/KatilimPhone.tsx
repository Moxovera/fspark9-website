import type { KatilimPhoneProps } from "@/types/content";

/**
 * Elif'in telefonu (KYC raporunun çerçevesi): kurum bildirimleri sistem
 * balonu (açık zemin, üstte küçük kurum adı), Elif'in mesajları sağda Ink
 * sohbet balonu, Kerem ve ev sahibininki solda beyaz sohbet balonu; ad
 * ayrı küçük satırda. `visible`'dan sonrakiler aşağıda ve görünmez bekler,
 * görünür olunca 480ms'de yerine gelir. Köşeleri yuvarlak olan tek yer.
 */
export default function KatilimPhone({ messages, visible, keyPrefix }: KatilimPhoneProps) {
  return (
    <div
      aria-live="polite"
      className="relative mx-auto flex min-h-[440px] w-[300px] max-w-full flex-col gap-2.5 rounded-[38px] border-[10px] border-ink bg-paper px-3.5 pt-[38px] pb-[22px] before:absolute before:top-2.5 before:left-1/2 before:h-1.5 before:w-20 before:-translate-x-1/2 before:rounded-[3px] before:bg-ink before:content-['']"
    >
      {messages.map((msg, i) => {
        const hidden = i < visible ? "" : "translate-y-2 opacity-0";
        const motion = "transition-[opacity,transform] duration-[480ms] ease-brand motion-reduce:transition-none";
        if (msg.kind === "system") {
          return (
            <div key={`${keyPrefix}-${i}`} className={`grid gap-[3px] rounded-[14px] border border-rule bg-white px-[13px] py-[10px] ${motion} ${hidden}`}>
              <span className="font-mono text-[10.5px] tracking-[0.08em] text-stone uppercase">{msg.from}</span>{" "}
              <span className="text-[14px] leading-[1.4]">{msg.text}</span>
            </div>
          );
        }
        const me = msg.kind === "me";
        return (
          <div key={`${keyPrefix}-${i}`} className={`grid max-w-[82%] gap-[3px] ${me ? "justify-items-end self-end" : "justify-items-start self-start"} ${motion} ${hidden}`}>
            <span className="px-1 font-mono text-[10.5px] tracking-[0.08em] text-stone uppercase">{msg.from}</span>{" "}
            <span
              className={`rounded-[16px] px-[13px] py-[9px] text-[14px] leading-[1.4] ${me ? "rounded-br-[4px] bg-ink text-paper" : "rounded-bl-[4px] border border-ink bg-white"}`}
            >
              {msg.text}
            </span>
          </div>
        );
      })}
    </div>
  );
}
