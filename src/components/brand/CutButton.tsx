import BookingCta from "@/components/booking/BookingCta";
import QuickCheckCta from "@/components/quick-check/QuickCheckCta";
import { ArrowRightIcon } from "@/components/icons";
import { Link } from "@/i18n/navigation";
import type { CutButtonProps } from "@/types/content";

const TONE = {
  flare: "bg-flare text-ink",
  paper: "bg-paper text-ink",
  ink: "bg-ink text-paper",
} as const;

// Board ölçüleri: sayfa içi 15px / 17-44-17-22, header 14px / 14-40-14-18.
const SIZE = {
  default: "text-[15px] py-[17px] pr-[44px] pl-[22px]",
  header: "text-[14px] py-[14px] pr-[40px] pl-[18px]",
} as const;

/**
 * Eğik sağ kenarlı buton (brand book v3 §5 "Cut", 18px eğim). Sitede tek
 * çağrı metni var ("Book a call") ve her örnek randevu penceresini açar,
 * bu yüzden bileşen BookingCta'yı sarıyor: kendisi server, sadece içteki
 * buton client. `href` verilirse aynı biçimde bir sayfa linki, `anchor`
 * verilirse sayfa içi çapa (Son Gün format sayfasındaki "Read the
 * episodes"). `opens="quickCheck"` randevu yerine Ön Kontrol penceresini açar
 * (açılışın ana butonu ve mobil alt çubuk, 2026-12-04).
 */
export default function CutButton({ label, tone = "flare", size = "default", href, anchor, opens = "booking", className }: CutButtonProps) {
  const classes = `group inline-flex items-center gap-[14px] font-sans leading-none font-bold whitespace-nowrap no-underline [clip-path:polygon(0_0,100%_0,calc(100%-18px)_100%,0_100%)] ${TONE[tone]} ${SIZE[size]} ${className ?? ""}`;
  // Board'daki metin oku (mono, 0.6em ilerleme) yerine SVG ok: görsel
  // boyutu 1em, negatif yatay margin ile kapladığı yer 0.6em, böylece
  // buton genişliği board'la aynı kalıyor.
  const content = (
    <>
      {label}
      <ArrowRightIcon className="go-arrow -mx-[0.2em] size-[1em] flex-none" />
    </>
  );
  if (anchor) {
    return (
      <a href={`#${anchor}`} className={classes}>
        {content}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return opens === "quickCheck" ? (
    <QuickCheckCta className={classes}>{content}</QuickCheckCta>
  ) : (
    <BookingCta className={classes}>{content}</BookingCta>
  );
}
