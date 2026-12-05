import BookingCta from "@/components/booking/BookingCta";
import PackageIcon from "@/components/home/PackageIcon";
import type { PackageRetainerProps } from "@/types/content";

/**
 * Kartların altındaki Advisory şeridi (paketler v2 §1.4): üçüncü bir paket
 * değil, "bunu da yapıyoruz" notu. Paper zemin, 2px Ink çerçeve, kare köşe,
 * gölge ve hover yok. Masaüstünde tek satır: solda 36px konuşma simgesi,
 * ortada mono etiket ve paragraf, sağda randevu penceresini açan altı çizili
 * metin bağlantısı. 768px altında alt alta, simge gizli.
 */
export default function PackageRetainer({ content }: PackageRetainerProps) {
  return (
    <aside className="flex flex-col items-start gap-6 border-2 border-ink bg-paper px-6 py-[18px] min-[768px]:flex-row min-[768px]:items-center">
      <span className="hidden min-[768px]:flex">
        <PackageIcon icon="chat" theme="flare" size={36} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
        <span className="font-mono text-[12px] leading-[normal] tracking-[0.06em] text-muted">{content.label}</span>
        <p className="m-0 text-[16px] leading-[1.5] text-ink">
          <strong className="font-display font-extrabold">{content.title}:</strong> {content.text}
        </p>
      </div>
      <BookingCta className="-my-3 inline-flex min-h-[44px] flex-none items-center text-left text-[15px] leading-[1.3] font-bold text-ink underline decoration-ink decoration-2 underline-offset-4 transition-[text-decoration-color] duration-150 ease-brand hover:decoration-flare motion-reduce:transition-none min-[768px]:whitespace-nowrap">
        {content.ctaLabel}
      </BookingCta>
    </aside>
  );
}
