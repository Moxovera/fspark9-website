import { Fragment } from "react";
import { Link } from "@/i18n/navigation";
import { PACKAGES_HREF } from "@/lib/packages";
import type { DoraInlineProps } from "@/types/content";

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(service:[a-z-]+\))/;

/**
 * DORA raporunun satır içi işaretleri: **kalın**, *italik* ve
 * [metin](service:slug) linki. Hizmet sayfaları 2026-12-04'te kalktı; link
 * ana sayfanın Paketler bölümüne gider. Metin kaynak dosyadaki
 * işaretleriyle birebir duruyor; burada sadece biçime dönüşüyor.
 */
export default function DoraInline({ text, locale }: DoraInlineProps) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(service:([a-z-]+)\)$/);
        if (link) {
          return (
            <Link key={i} href={PACKAGES_HREF} locale={locale}>
              {link[1]}
            </Link>
          );
        }
        if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
