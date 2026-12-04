"use client";

import { useQuickCheck } from "@/components/quick-check/QuickCheckProvider";
import type { QuickCheckCtaProps } from "@/types/content";

/** Ön Kontrol penceresini açan düğme (BookingCta'nın eşi). */
export default function QuickCheckCta({ className, children }: QuickCheckCtaProps) {
  const { open } = useQuickCheck();
  return (
    <button type="button" onClick={open} className={`cursor-pointer ${className ?? ""}`}>
      {children}
    </button>
  );
}
