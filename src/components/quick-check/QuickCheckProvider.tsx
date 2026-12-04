"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { QuickCheckProviderProps } from "@/types/content";

interface QuickCheckContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const QuickCheckContext = createContext<QuickCheckContextValue | null>(null);

/**
 * Ön Kontrol penceresinin açık/kapalı durumu (BookingProvider deseni).
 * Sayfadaki her "Ücretsiz Ön Kontrol" düğmesi aynı pencereyi açar.
 */
export default function QuickCheckProvider({ children }: QuickCheckProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const value = useMemo(() => ({ isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false) }), [isOpen]);
  return <QuickCheckContext.Provider value={value}>{children}</QuickCheckContext.Provider>;
}

export function useQuickCheck() {
  const ctx = useContext(QuickCheckContext);
  if (!ctx) throw new Error("useQuickCheck must be used within a QuickCheckProvider");
  return ctx;
}
