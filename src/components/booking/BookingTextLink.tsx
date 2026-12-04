"use client";

import { ArrowRightIcon } from "@/components/icons";
import { useBooking } from "@/hooks/useBooking";
import type { BookingTextLinkProps } from "@/types/content";

/**
 * TextLink görünümünde randevu düğmesi (açılıştaki "Görüşme ayarla"):
 * sayfaya gitmez, randevu penceresini açar, bu yüzden <button>.
 */
export default function BookingTextLink({ label, ground = "paper", className }: BookingTextLinkProps) {
  const { open } = useBooking();
  const color = ground === "ink" ? "text-paper" : "text-ink";
  return (
    <button
      type="button"
      onClick={open}
      className={`group inline-flex min-h-11 cursor-pointer items-center text-[15px] font-bold whitespace-nowrap ${color} ${className ?? ""}`}
    >
      <span className="text-link-line inline-flex items-center gap-[10px] pb-[5px] leading-[normal]">
        {label}
        <ArrowRightIcon className="go-arrow -mx-[0.2em] size-[1em] flex-none" />
      </span>
    </button>
  );
}
