"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";

// Açılışı Paper olan sayfalar: header'ları hep açık (board Legal, ThankYou).
// Diğer her sayfa Ink açılışla başlıyor, header koyu başlayıp 80px'ten
// sonra açığa dönüyor.
const LIGHT_ROUTES = new Set(["/impressum", "/terms", "/privacy", "/cookies", "/thank-you"]);
const SCROLL_THRESHOLD = 80;

/**
 * Header'ın client kısmı (brief v4 §5). İçerik server'da (Header.tsx)
 * üretilip children olarak geliyor; burada sadece <header> etiketi ve ton:
 * `data-tone="dark"` Ink açılışın üstünde, `light` 80px kaydırınca ve açık
 * sayfalarda. Çocuklar renklerini `group-data-[tone=light]/header:` ile
 * bundan alıyor.
 *
 * Scroll dinleyicisi passive ve rAF ile kısılmış, her olayda layout
 * okumuyor.
 */
export default function HeaderFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    const apply = () => {
      rafId = null;
      const next = window.scrollY > SCROLL_THRESHOLD;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(apply);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    apply();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const light = LIGHT_ROUTES.has(pathname) || scrolled;

  return (
    <header
      data-tone={light ? "light" : "dark"}
      className={`group/header fixed inset-x-0 top-0 z-[95] border-b transition-[background-color,border-color] duration-[240ms] ease-brand ${
        light ? "border-rule bg-paper" : "on-ink border-headrule bg-ink"
      }`}
    >
      {children}
    </header>
  );
}
