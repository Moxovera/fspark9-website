import ReportGate from "@/components/spark/gate/ReportGate";
import CutButton from "@/components/brand/CutButton";
import CutWord from "@/components/brand/CutWord";
import Portrait from "@/components/brand/Portrait";
import TextLink from "@/components/brand/TextLink";
import { Link } from "@/i18n/navigation";
import { ArrowRightIcon } from "@/components/icons";
import { bandPad, wrap } from "@/components/spark/report/ReportParts";
import KatilimBridge from "@/components/spark/report/katilim/KatilimBridge";
import KatilimBuild from "@/components/spark/report/katilim/KatilimBuild";
import KatilimCalcTag from "@/components/spark/report/katilim/KatilimCalcTag";
import KatilimClusters from "@/components/spark/report/katilim/KatilimClusters";
import KatilimFigures from "@/components/spark/report/katilim/KatilimFigures";
import KatilimGrowth from "@/components/spark/report/katilim/KatilimGrowth";
import KatilimMap from "@/components/spark/report/katilim/KatilimMap";
import KatilimOpen from "@/components/spark/report/katilim/KatilimOpen";
import KatilimReading from "@/components/spark/report/katilim/KatilimReading";
import KatilimStory from "@/components/spark/report/katilim/KatilimStory";
import KatilimTimeline from "@/components/spark/report/katilim/KatilimTimeline";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { pdfLinkLabel } from "@/content/katilim-haritasi-lead";
import { monoText } from "@/components/spark/decisions/styles";
import type { KatilimEpisodeProps, ReportHead } from "@/types/content";

type Tone = "paper" | "white";

const band = (tone: Tone) => `scroll-mt-[150px] ${tone === "white" ? "bg-white" : "bg-paper"} ${bandPad}`;
const small = "font-mono text-[11.5px] font-medium tracking-[0.08em] uppercase";

/**
 * Sektör raporu Nº 07 Türkiye katılım bankacılığı haritası (layout
 * "katilim", metin Spark/sector reports/katilim-haritasi/). Açılış ve
 * 01 Tek ekranda harita herkese açık; 02'den sonrası bülten kapısının
 * arkasında (Studio'da "Devamı bültenle açılsın" açıksa). Etkileşimli
 * parçalar client yapraklar; geri kalanı server. Sayfada sonsuz dönen bir
 * şey yok: sayılar, çizgiler, daireler, kareler ve oklar bir kez oynar.
 */
export default function KatilimEpisode({ report, locale, gate, portraitSrc, portraitAlt }: KatilimEpisodeProps) {
  const { hero, short, map, photo, table, clusters, build, home, story, open, note, close, sources, readingLabel, calcLabel, questionLabel } = report;
  const t = sources.sourceTemplate;
  const text = (s: string) => <Psd3Text text={s} template={t} />;
  const refs = (r: string) => (r ? <> {text(r)}</> : null);

  const head = (h: ReportHead, id: string, big = false) => (
    <div className="mb-[clamp(28px,4vw,48px)] grid gap-2.5 border-t-2 border-ink pt-[18px]">
      <div className={`${monoText} flex flex-wrap gap-3.5`}>
        {h.index && <span>{h.index}</span>} <span>{h.label}</span>
      </div>
      {h.title && (
        <h2
          id={id}
          className={`m-0 font-display font-extrabold text-balance ${big ? "max-w-[20ch] text-[clamp(32px,5vw,60px)] leading-[1.02] tracking-[-0.035em]" : "max-w-[24ch] text-[clamp(26px,3.6vw,44px)] leading-[1.06] tracking-[-0.03em]"}`}
        >
          {h.title}
        </h2>
      )}
      {h.lede && <p className="mt-1 mb-0 max-w-[64ch] text-stone">{text(h.lede)}</p>}
    </div>
  );
  const subTitle = (s: string) => <h3 className={`${small} mt-[clamp(40px,6vw,64px)] mb-4`}>{s}</h3>;

  return (
    <div className="text-[17px] leading-[1.55]">
      {/* Açılış */}
      <header className="on-ink relative overflow-hidden bg-ink text-paper">
        <div
          aria-hidden="true"
          className="text-outline-inkrule pointer-events-none absolute -top-[0.12em] right-[-1%] font-display text-[clamp(180px,32vw,420px)] leading-none font-extrabold tracking-[-0.06em] select-none"
        >
          {hero.bigNo}
        </div>
        <div className={`${wrap} ${bandPad} relative`}>
          <div className={`${monoText} flex flex-wrap gap-x-[18px] gap-y-1 text-dust`}>
            <span>{hero.kicker}</span> <span>{hero.meta[2]}</span>
          </div>
          <h1 className="mt-[22px] mb-[26px] max-w-[13ch] font-display text-[clamp(44px,8vw,104px)] leading-[0.96] font-extrabold tracking-[-0.045em] text-balance">
            {hero.titleLead} <CutWord>{hero.titleCut}</CutWord>
          </h1>
          <p className="m-0 max-w-[52ch] text-[clamp(18px,2vw,22px)] leading-[1.45]">{hero.sub}</p>
          <div className="mt-[clamp(40px,6vw,72px)]">
            <KatilimFigures figures={hero.figures} locale={locale} template={t} variant="hero" />
          </div>
        </div>
      </header>

      {/* 01 Tek ekranda harita */}
      <section id="short" aria-labelledby="short-title" className={band("paper")}>
        <div className={wrap}>
          {head(short.head, "short-title")}
          <ol className="m-0 grid list-none grid-cols-1 gap-x-10 p-0 min-[821px]:grid-cols-2">
            {short.items.map((item, i) => (
              <li key={i} className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-3 border-t border-rule py-4">
                <span className="pt-1 font-mono text-[12px] text-stone tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <p className="m-0 text-[15.5px]">
                  {text(item.text)}
                  {item.calc && (
                    <>
                      {" "}
                      <KatilimCalcTag label={calcLabel} />
                    </>
                  )}
                </p>
              </li>
            ))}
          </ol>
          <KatilimReading label={readingLabel} text={short.reading} template={t} />
          <div className="mt-5">
            <TextLink href="/katilim-haritasi" label={pdfLinkLabel[locale]} />
          </div>
          <div className="mt-[clamp(40px,6vw,64px)]">
            <KatilimMap map={map} locale={locale} calcLabel={calcLabel} template={t} />
          </div>
        </div>
      </section>

      <ReportGate gate={gate} locale={locale}>
        {/* 02 Sektörün fotoğrafı */}
        <section id="photo" aria-labelledby="photo-title" className={band("white")}>
          <div className={wrap}>
            {head(photo.head, "photo-title")}
            <KatilimGrowth photo={photo} locale={locale} template={t} />
            <div className="mt-[clamp(36px,5vw,56px)] grid grid-cols-1 gap-x-8 min-[721px]:grid-cols-3">
              {photo.figures.map((f) => (
                <div key={f.value} className="grid min-w-0 content-start gap-3 border-t-2 border-ink pt-5 pb-6">
                  <div className="font-display text-[clamp(40px,5.4vw,68px)] leading-[0.9] font-extrabold tracking-[-0.04em] whitespace-nowrap tabular-nums">{f.value}</div>{" "}
                  <p className="m-0 max-w-[36ch] text-[15.5px] leading-[1.45]">{text(f.label)}</p>
                </div>
              ))}
            </div>
            <KatilimReading label={readingLabel} text={photo.reading} template={t} />

            {subTitle(photo.september.title)}
            <p className="mt-0 mb-4 max-w-[64ch] text-[15px] text-stone">{photo.september.sub}</p>
            <div role="region" aria-label={photo.september.title} tabIndex={0} className="-mx-1 overflow-x-auto overscroll-x-contain px-1 pb-2 [scroll-snap-type:x_mandatory]">
              <ul className="m-0 flex list-none gap-3 p-0 min-[1181px]:grid min-[1181px]:grid-cols-6">
                {photo.september.cards.map((c) => (
                  <li key={c.bank} className="grid w-[220px] flex-none content-start gap-2 border-t-2 border-ink bg-paper p-4 [scroll-snap-align:start] min-[1181px]:w-auto">
                    <span className="font-display text-[17px] leading-[1.15] font-extrabold">{c.bank}</span>{" "}
                    <p className="m-0 text-[14px] leading-[1.45]">
                      {c.text}
                      {refs(c.refs)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 mb-0 max-w-[70ch] text-[13.5px] text-stone">{photo.september.note}</p>
          </div>
        </section>

        {/* 03 Masa yeniden kuruluyor */}
        <section id="table" aria-labelledby="table-title" className={band("paper")}>
          <div className={wrap}>
            {head(table.head, "table-title")}
            <KatilimTimeline table={table} template={t} />
            <div className="mt-[clamp(36px,5vw,56px)] grid grid-cols-1 gap-5 min-[901px]:grid-cols-3">
              {table.cards.map((c) => (
                <article key={c.title} className="grid min-w-0 content-start gap-3 border-t-2 border-ink bg-white px-[22px] pt-[22px] pb-[26px]">
                  <h3 className="m-0 font-display text-[20px] leading-[1.2] font-bold tracking-[-0.015em]">{c.title}</h3>{" "}
                  <p className="m-0 text-[15.5px]">
                    {c.text}
                    {refs(c.refs)}
                  </p>
                </article>
              ))}
            </div>
            <KatilimReading label={readingLabel} text={table.reading} template={t} />
          </div>
        </section>

        {/* 04 Dört küme */}
        <section id="clusters" aria-labelledby="clusters-title" className={band("white")}>
          <div className={wrap}>
            {head(clusters.head, "clusters-title", true)}
            <KatilimClusters clusters={clusters} readingLabel={readingLabel} calcLabel={calcLabel} template={t} />
          </div>
        </section>

        {/* 05 Bankanı kur */}
        <section id="build" aria-labelledby="build-title" className={band("paper")}>
          <div className={wrap}>
            {head(build.head, "build-title")}
            <KatilimBuild build={build} questionLabel={questionLabel} template={t} />

            {subTitle(build.sameTitle)}
            <ul className="m-0 grid list-none p-0">
              {build.same.map((r) => (
                <li
                  key={r.area}
                  className="grid grid-cols-1 gap-1.5 border-b border-rule py-4 first:border-t-2 first:border-t-ink min-[821px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)_minmax(0,1.2fr)] min-[821px]:gap-6"
                >
                  <span className="font-display text-[17px] leading-[1.2] font-extrabold">{r.area}</span>{" "}
                  <span className="text-[15.5px]">
                    {r.state}
                    {refs(r.refs)}
                  </span>{" "}
                  <span className="text-[15.5px] text-stone">{r.why}</span>
                </li>
              ))}
            </ul>

            {subTitle(build.hardTitle)}
            <ol className="m-0 grid list-none grid-cols-1 gap-x-10 p-0 min-[821px]:grid-cols-2">
              {build.hard.map((h, i) => (
                <li key={i} className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-3 border-t border-rule py-4">
                  <span className="pt-1 font-mono text-[12px] text-stone tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <p className="m-0 text-[15.5px]">
                    {text(h.text)}
                    {refs(h.refs)}
                  </p>
                </li>
              ))}
            </ol>
            <KatilimReading label={readingLabel} text={build.reading} template={t} />
          </div>
        </section>

        {/* 06 Ev: en büyük boşluk */}
        <section id="home" aria-labelledby="home-title" className={band("white")}>
          <div className={wrap}>
            {head(home.head, "home-title")}
            <KatilimFigures figures={home.figures} locale={locale} template={t} calcLabel={calcLabel} variant="band" />

            <div className="mt-[clamp(32px,5vw,56px)] grid grid-cols-1 items-start gap-[clamp(20px,3vw,40px)] min-[861px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <div className="border-t-4 border-ink bg-paper p-[clamp(18px,3vw,26px)]">
                <h3 className="m-0 mb-3 font-display text-[clamp(20px,2.4vw,26px)] leading-[1.15] font-extrabold tracking-[-0.02em]">{home.savings.title}</h3>
                <dl className="m-0 grid">
                  {home.savings.rows.map((r) => (
                    <div key={r.label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-baseline gap-3 border-t border-rule py-2.5">
                      <dt className="text-[14px] text-stone">{r.label}</dt>{" "}
                      <dd className="m-0 font-display text-[16px] font-bold">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 mb-0 text-[13.5px] text-stone">{text(home.savings.foot)}</p>
              </div>
              <p className="m-0 max-w-[60ch] text-[16.5px]">{text(home.savings.text)}</p>
            </div>

            {subTitle(home.bridge.title)}
            <KatilimBridge bridge={home.bridge} template={t} />
            <Link
              href={{ pathname: "/spark/[formatSlug]/[episodeSlug]", params: { formatSlug: home.bridge.link.formatSlug, episodeSlug: home.bridge.link.episodeSlug } }}
              className="group mt-5 inline-flex min-h-11 max-w-full items-center text-[15px] font-bold text-ink no-underline"
            >
              <span className="text-link-line inline-flex items-center gap-[10px] pb-[5px] leading-[1.35]">
                <span>{home.bridge.link.label}</span>
                <ArrowRightIcon className="go-arrow -mx-[0.2em] size-[1em] flex-none" />
              </span>
            </Link>

            <ul className="mt-[clamp(32px,5vw,48px)] mb-0 grid list-none p-0">
              {home.race.map((r, i) => (
                <li key={i} className="border-b border-rule py-4 text-[15.5px] first:border-t-2 first:border-t-ink">
                  {text(r.text)}
                  {refs(r.refs)}
                </li>
              ))}
            </ul>
            <KatilimReading label={readingLabel} text={home.reading} template={t} />
          </div>
        </section>

        {/* 07 Kullanıcı hikayesi */}
        <section id="story" aria-labelledby="story-title" className={band("paper")}>
          <div className={wrap}>
            {head(story.head, "story-title")}
            <KatilimStory story={story} questionLabel={questionLabel} template={t} />
          </div>
        </section>

        {/* 08 Açık kalan alanlar */}
        <section id="open" aria-labelledby="open-title" className={band("white")}>
          <div className={wrap}>
            {head(open.head, "open-title")}
            <KatilimOpen open={open} template={t} />
            <KatilimReading label={readingLabel} text={open.reading} template={t} />
          </div>
        </section>

        {/* 09 fspark9 notu */}
        <section id="note" aria-labelledby="note-title" className={band("paper")}>
          <div className={wrap}>
            {head({ ...note.head, lede: undefined }, "note-title")}
            <div className="grid max-w-[940px] grid-cols-1 items-start gap-7 min-[641px]:grid-cols-[120px_minmax(0,1fr)]">
              <Portrait alt={portraitAlt} src={portraitSrc} sizes="120px" className="relative size-[84px] min-[641px]:size-[120px]" />
              <div>
                <p className="m-0 max-w-[64ch]">{note.head.lede}</p>
                <ol className="mt-[22px] mb-0 grid list-none p-0">
                  {note.questions.map((q, i) => (
                    <li key={q} className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 border-t border-rule py-4">
                      <span className="font-mono text-[13px] text-stone">{String(i + 1).padStart(2, "0")}</span>
                      <p className="m-0 font-display text-[clamp(19px,2.2vw,24px)] leading-[1.25] font-bold tracking-[-0.015em]">{q}</p>
                    </li>
                  ))}
                </ol>
                <p className={`${monoText} mt-4 mb-0 text-ink`}>{note.signature}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Ink kapanış */}
        <section className={`on-ink bg-ink text-paper ${bandPad}`}>
          <div className={wrap}>
            <h2 className="m-0 max-w-[16ch] font-display text-[clamp(34px,5.6vw,72px)] leading-[0.98] font-extrabold tracking-[-0.04em] text-balance">{close.title}</h2>
            <p className="mt-[18px] mb-0 max-w-[58ch] text-dust">{close.text}</p>
            <div className="mt-[30px] flex flex-wrap items-center gap-x-[26px] gap-y-3">
              <CutButton label={close.bookLabel} />{" "}
              <TextLink href={{ pathname: "/services/[slug]", params: { slug: close.serviceSlug } }} label={close.serviceLabel} ground="ink" />{" "}
              <a href="#story" className="inline-flex min-h-11 items-center text-[15.5px] text-paper">
                {close.storyLabel}
              </a>
            </div>
          </div>
        </section>

        {/* Kaynaklar */}
        <section id="sources" aria-labelledby="sources-title" className={band("paper")}>
          <div className={wrap}>
            <div className="mb-6 grid gap-2.5 border-t-2 border-ink pt-[18px]">
              <h2 id="sources-title" className={`${monoText} m-0`}>
                {sources.head.label}
              </h2>
              <p className="m-0 max-w-[80ch] text-[14.5px] text-stone">{sources.intro}</p>
            </div>
            <ol className="m-0 list-none p-0 [column-gap:40px] [columns:2_380px]">
              {sources.items.map((s, i) => (
                <li key={i} id={`source-${i + 1}`} className="grid scroll-mt-[150px] grid-cols-[34px_1fr] gap-2 border-b border-rule py-2.5 text-[14px] [break-inside:avoid]">
                  <span className="font-mono text-[12px] text-stone">[{i + 1}]</span>{" "}
                  <span className="min-w-0">
                    {s.parts.map((p, j) => (
                      <span key={j}>
                        {j > 0 && " · "}
                        {p.label}{" "}
                        <a href={p.href} target="_blank" rel="noopener" className="break-words">
                          {new URL(p.href).hostname}
                        </a>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </ReportGate>
    </div>
  );
}
