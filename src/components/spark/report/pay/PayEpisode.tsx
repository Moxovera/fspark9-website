import ReportGate from "@/components/spark/gate/ReportGate";
import { PACKAGES_HREF } from "@/lib/packages";
import CutButton from "@/components/brand/CutButton";
import CutWord from "@/components/brand/CutWord";
import Portrait from "@/components/brand/Portrait";
import TextLink from "@/components/brand/TextLink";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { wrap } from "@/components/spark/report/ReportParts";
import PayBars from "@/components/spark/report/pay/PayBars";
import PayFigures from "@/components/spark/report/pay/PayFigures";
import PayReach from "@/components/spark/report/pay/PayReach";
import PaySwitch from "@/components/spark/report/pay/PaySwitch";
import PayTable from "@/components/spark/report/pay/PayTable";
import RetailReading from "@/components/spark/report/retail/RetailReading";
import type { PayEpisodeProps, PayHead } from "@/types/content";

type Tone = "paper" | "white";

const band = (tone: Tone) => `scroll-mt-[150px] ${tone === "white" ? "bg-white" : "bg-paper"} py-[clamp(56px,8vw,96px)]`;
const mono = "font-mono text-[12px] leading-[1.4] font-medium tracking-[0.08em]";
const h2 = "m-0 mb-[18px] font-display text-[clamp(26px,3.4vw,40px)] leading-[1.08] font-bold tracking-[-0.025em] text-balance";
const h3 = "m-0 mb-2.5 font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em]";
const small = "text-[14px] leading-[1.5] text-stone";
const block = "mt-14 border-t-2 border-ink pt-7";

/**
 * Sektör raporu Nº 10 Almanya'da online nasıl ödenir, mini rapor (layout
 * "pay", metin ve prototip Spark/Sector-almanya-online-odeme/). Mehmet'in
 * notu açılıştan hemen sonra. Bülten kapısı yok (belgede `gated: false`);
 * Studio'da açılırsa kapı 01'den sonra başlar. Çubuklar görünür olunca bir
 * kez büyür, tek etkileşim 02'deki anahtar; gerisi server.
 */
export default function PayEpisode({ report, locale, formatSlug, gate, portraitSrc, portraitAlt }: PayEpisodeProps) {
  const { hero, note, size, how, compare, cost, law, result, close, sources, readingLabel } = report;
  const t = sources.sourceTemplate;
  const text = (s: string) => <Psd3Text text={s} template={t} />;

  const head = (h: PayHead, id: string, width = "max-w-[22ch]") => (
    <>
      <p className={`${mono} m-0 mb-3.5 text-stone uppercase`}>{h.label}</p>
      <h2 id={id} className={`${h2} ${width}`}>
        {h.title}
      </h2>
      {h.lede && <p className="m-0 mb-10 max-w-[62ch]">{text(h.lede)}</p>}
    </>
  );

  return (
    <div className="text-[17px] leading-[1.55]">
      {/* Açılış */}
      <header className="on-ink relative overflow-hidden bg-ink pt-7 pb-[clamp(56px,7vw,88px)] text-paper">
        <div
          aria-hidden="true"
          className="text-outline-inkrule pointer-events-none absolute top-[70px] right-[4vw] font-display text-[clamp(160px,26vw,380px)] leading-[0.8] font-extrabold select-none max-[700px]:hidden"
        >
          {hero.bigNo}
        </div>
        <div className={`${wrap} relative`}>
          <p className={`${mono} m-0 mt-[clamp(32px,6vw,72px)] mb-[26px] text-dust uppercase`}>{hero.kicker}</p>
          <h1 className="m-0 max-w-[13ch] font-display text-[clamp(44px,7vw,96px)] leading-[0.95] font-extrabold tracking-[-0.04em]">
            {hero.titleLead} <CutWord className="pt-[0.04em]! pr-[0.4em]! pb-[0.14em]! pl-[0.06em]!">{hero.titleCut}</CutWord>
          </h1>
          <p className="mt-7 mb-14 max-w-[62ch] text-paper">{hero.sub}</p>
          <PayFigures figures={hero.figures} template={t} variant="hero" />
        </div>
      </header>

      {/* Mehmet'in notu */}
      <section id="note" aria-labelledby="note-title" className={band("white")}>
        <div className={`${wrap} grid grid-cols-1 items-start gap-10 min-[701px]:grid-cols-[200px_minmax(0,1fr)]`}>
          <Portrait alt={portraitAlt} src={portraitSrc} sizes="200px" className="relative size-[140px] min-[701px]:size-[200px]" />
          <div className="min-w-0">
            {head(note.head, "note-title", "max-w-[26ch]")}
            {note.paragraphs.map((p) => (
              <p key={p} className="m-0 mb-3.5 max-w-[62ch] text-[18px]">
                {p}
              </p>
            ))}
            <p className={`${mono} m-0`}>{note.signature}</p>
          </div>
        </div>
      </section>

      {/* 01 Büyüklük */}
      <section id="size" aria-labelledby="size-title" className={band("paper")}>
        <div className={wrap}>
          {head(size.head, "size-title")}
          <h3 className={h3}>{size.chartTitle}</h3>
          <div className="mt-2 mb-3.5 border-t-2 border-ink pt-2.5">
            <PayBars bars={size.bars} max={size.bars[0].value} />
          </div>
          <p className={`m-0 mb-11 ${small}`}>{text(size.chartNote)}</p>
          <PayFigures figures={size.figures} template={t} variant="band" />
          <div className={block}>
            <h3 className={h3}>{size.reach.title}</h3>
            <p className="mt-[17px] mb-0 max-w-[62ch]">{size.reach.text}</p>
            <PayReach reach={size.reach} />
            <p className={`m-0 mt-3.5 ${small}`}>{text(size.reach.note)}</p>
          </div>
        </div>
      </section>

      <ReportGate gate={gate} locale={locale}>
        {/* 02 Nasıl çalışıyor */}
        <section id="how" aria-labelledby="how-title" className={band("white")}>
          <div className={wrap}>
            {head(how.head, "how-title")}
            <PaySwitch labels={how.switch} steps={how.steps} groupLabel={how.head.title} template={t} />
            <RetailReading label={readingLabel} text={how.reading} template={t} onWhite />
            <div className={block}>
              <h3 className={h3}>{how.origin.title}</h3>
              <p className="mt-[17px] mb-0 max-w-[62ch]">{text(how.origin.text)}</p>
            </div>
            <div className={block}>
              <h3 className={h3}>{how.why.title}</h3>
              <PayBars bars={how.why.bars} max={how.why.bars[0].value} />
              <p className={`m-0 mt-3.5 ${small}`}>{text(how.why.note)}</p>
            </div>
          </div>
        </section>

        {/* 03 Karşılaştırma */}
        <section id="compare" aria-labelledby="compare-title" className={band("paper")}>
          <div className={wrap}>
            {head(compare.head, "compare-title")}
            <PayTable compare={compare} template={t} />
            <p className={`m-0 mt-3.5 max-w-[820px] ${small}`}>{compare.note}</p>
          </div>
        </section>

        {/* 04 Bedeli */}
        <section id="cost" aria-labelledby="cost-title" className={band("white")}>
          <div className={wrap}>
            {head(cost.head, "cost-title")}
            <PayFigures figures={cost.figures} template={t} variant="band" />
            <p className={`m-0 max-w-[820px] ${small}`}>{cost.note}</p>
            <div className={block}>
              <h3 className={h3}>{cost.after.title}</h3>
              <p className="m-0 mb-10 max-w-[62ch]">{cost.after.text}</p>
              <PayFigures figures={cost.after.figures} template={t} variant="band" />
              <p className={`m-0 ${small}`}>{cost.after.note}</p>
              <RetailReading label={readingLabel} text={cost.after.reading} template={t} onWhite />
            </div>
          </div>
        </section>

        {/* 05 Yeni yasa */}
        <section id="law" aria-labelledby="law-title" className={band("paper")}>
          <div className={wrap}>
            {head(law.head, "law-title")}
            <div className="grid grid-cols-1 gap-6 min-[861px]:grid-cols-3">
              {law.cards.map((c) => (
                <div key={c.who} className="min-w-0 border-t-2 border-ink bg-white p-[22px]">
                  <h3 className="m-0 text-[17px] font-bold">{c.who}</h3>
                  <p className="mt-2.5 mb-3.5 font-display text-[clamp(34px,3.6vw,48px)] leading-[1.05] font-extrabold tracking-[-0.03em]">{c.value}</p>
                  <p className="m-0">{text(c.text)}</p>
                </div>
              ))}
            </div>
            <div className="mt-9 max-w-[66ch] text-[18px]">
              {law.paragraphs.map((p) => (
                <p key={p} className="m-0 mt-[18px]">
                  {text(p)}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 06 Sonuç */}
        <section id="result" aria-labelledby="result-title" className={band("white")}>
          <div className={wrap}>
            {head(result.head, "result-title")}
            <RetailReading label={readingLabel} text={result.reading} template={t} big onWhite />
            <h3 className={`${h3} mt-11! mb-[22px]!`}>{result.questionsTitle}</h3>
            <ol className="m-0 grid list-none grid-cols-1 gap-x-12 gap-y-7 p-0 min-[801px]:grid-cols-2">
              {result.questions.map((q, i) => (
                <li key={q} className="relative pl-11">
                  <span aria-hidden="true" className="absolute -top-1 left-0 font-display text-[28px] font-extrabold">
                    {i + 1}
                  </span>
                  {q}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Ink kapanış */}
        <section className="on-ink bg-ink py-[clamp(56px,8vw,96px)] text-paper">
          <div className={wrap}>
            <h2 className={`${h2} max-w-[20ch]`}>{close.title}</h2>
            <p className="m-0 max-w-[62ch] text-paper">{close.text}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <CutButton label={close.bookLabel} /> <TextLink href={PACKAGES_HREF} label={close.packagesLabel} ground="ink" />{" "}
              <TextLink href={{ pathname: "/spark/[formatSlug]/[episodeSlug]", params: { formatSlug, episodeSlug: close.reportSlug } }} label={close.reportLabel} ground="ink" />
            </div>
          </div>
        </section>

        {/* Kaynaklar */}
        <section id="sources" aria-labelledby="sources-title" className={band("paper")}>
          <div className={wrap}>
            <h2 id="sources-title" className={h2}>
              {sources.head.title}
            </h2>
            <p className={`m-0 max-w-[70ch] ${small}`}>{sources.intro}</p>
            <ol className="mt-4 mb-0 list-decimal pl-9 text-[13px] leading-[1.45] text-stone min-[801px]:[column-gap:48px] min-[801px]:[columns:2]">
              {sources.items.map((s, i) => (
                <li key={s.href} id={`source-${i + 1}`} className="mb-2 scroll-mt-[150px] [break-inside:avoid] target:bg-flare target:text-ink">
                  {s.label}{" "}
                  <a href={s.href} target="_blank" rel="noopener" className="underline [overflow-wrap:anywhere]">
                    {s.href}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </ReportGate>
    </div>
  );
}
