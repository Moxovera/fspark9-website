"use client";

import CutButton from "@/components/brand/CutButton";
import { useBooking } from "@/hooks/useBooking";
import { useMobileMenu } from "@/components/chrome/MobileMenuContext";
import { useQuickCheck } from "@/components/quick-check/QuickCheckProvider";
import type { MobileBookingBarProps } from "@/types/content";

/**
 * Mobilde alt sabit çubuk (brief v4 §5): 900px altında görünen Paper çubuk,
 * üstte Rule çizgi, tam genişlik Flare cut buton. 2026-12-04'ten beri
 * "Ücretsiz Ön Kontrol" (`quickCheck` true) ve Ön Kontrol penceresini açar;
 * Ön Kontrol içeriği yoksa eskisi gibi randevu. Randevu penceresi, Ön
 * Kontrol ya da mobil menü açıkken gizli. Tailwind'in
 * `max-[900px]:` varyantı "900'ün altı" demek (bkz. CLAUDE.md).
 *
 * Yüksekliği `--booking-bar-h` (globals.css): Spark bülten kutusu çubuğun
 * hemen üstüne bu değişkenle oturuyor. iOS güvenli alanı değişkende.
 *
 * z-index 80: header (95), mobil menü (110) ve randevu penceresinin altında.
 */
export default function MobileBookingBar({ label, quickCheck = false }: MobileBookingBarProps) {
  const { isOpen: bookingOpen } = useBooking();
  const { isOpen: menuOpen } = useMobileMenu();
  const { isOpen: quickCheckOpen } = useQuickCheck();
  // Gizlenirken DOM'dan çıkmıyor: randevu penceresi kapanınca odak bu
  // butona geri dönebilsin (kaldırılsaydı odak sayfada kayboluyordu).
  const hidden = bookingOpen || menuOpen || quickCheckOpen;

  return (
    <div
      aria-hidden={hidden || undefined}
      className={`fixed inset-x-0 bottom-0 z-[80] hidden h-[var(--booking-bar-h)] border-t border-rule bg-paper px-5 pt-3 max-[900px]:block ${hidden ? "invisible" : ""}`}
    >
      <CutButton label={label} opens={quickCheck ? "quickCheck" : "booking"} className="w-full justify-center" />
    </div>
  );
}
