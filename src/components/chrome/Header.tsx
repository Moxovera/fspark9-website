import { Link } from "@/i18n/navigation";
import Logo from "@/components/brand/Logo";
import CutButton from "@/components/brand/CutButton";
import HeaderFrame from "@/components/chrome/HeaderFrame";
import LocaleSwitcher from "@/components/chrome/LocaleSwitcher";
import NewsletterMenuLink from "@/components/spark/newsletter/NewsletterMenuLink";
import MobileNav from "@/components/chrome/MobileNav";
import { PACKAGES_HREF } from "@/lib/packages";
import type { HeaderProps } from "@/types/content";

const NAV_LINK =
  "border-b-2 border-transparent pt-[6px] pb-1 text-[15px] leading-[normal] font-medium text-paper no-underline group-data-[tone=light]/header:text-ink";

/**
 * Header (brief v4 §5, board Main / HeaderSticky / HomeMobile; paketler
 * güncellemesi 2026-12-04: Services menüsü yerine Paketler bağlantısı).
 * Server component: içerik burada, ton HeaderFrame'de. Ink açılışın üstünde koyu (Paper metin, Paper buton),
 * 80px kaydırınca açık (Ink metin, Ink buton).
 *
 * 900px ve üstü masaüstü düzen, altı logo ve burger. Board ölçüleri
 * (64px kenar, 64px ara, 40px nav arası) 1280px'ten itibaren birebir;
 * 900 ile 1280 arasında aynı sıra daha dar aralıklarla sığıyor.
 */
export default function Header({ chrome, newsletter, locale }: HeaderProps) {
  return (
    <HeaderFrame>
      <div className="flex h-[63px] items-center justify-between px-5 min-[900px]:h-[83px] min-[900px]:justify-start min-[900px]:gap-8 min-[900px]:px-8 min-[1280px]:gap-16 min-[1280px]:px-16">
        <Link
          href="/"
          aria-label={chrome.homeLabel}
          className="flex min-h-11 items-center text-paper group-data-[tone=light]/header:text-ink"
        >
          <Logo label={chrome.brandName} className="h-[22px] min-[900px]:h-[27px]" />
        </Link>

        <nav className="hidden items-center gap-5 min-[900px]:flex min-[1100px]:gap-7 min-[1280px]:gap-10">
          <Link href={PACKAGES_HREF} className={NAV_LINK}>
            {chrome.packagesLabel}
          </Link>
          {chrome.nav.map((item) =>
            item.href === "/spark" ? (
              <span key={item.label} className="flex items-center gap-2 min-[1100px]:gap-4">
                <Link href={item.href} className={NAV_LINK}>
                  {item.label}
                </Link>
                <span aria-hidden="true" className="h-4 w-px bg-paper/35 group-data-[tone=light]/header:bg-ink/30" />
                <NewsletterMenuLink variant="desktop" content={newsletter} />
              </span>
            ) : (
              <Link key={item.label} href={item.href} className={NAV_LINK}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden flex-grow min-[900px]:block" />

        <div className="hidden min-[900px]:block">
          <LocaleSwitcher locale={locale} />
        </div>

        <div className="hidden min-[900px]:block">
          <CutButton
            label={chrome.bookLabel}
            tone="paper"
            size="header"
            className="transition-colors duration-[240ms] ease-brand group-data-[tone=light]/header:bg-ink group-data-[tone=light]/header:text-paper"
          />
        </div>

        <MobileNav chrome={chrome} newsletter={newsletter} locale={locale} />
      </div>

    </HeaderFrame>
  );
}
