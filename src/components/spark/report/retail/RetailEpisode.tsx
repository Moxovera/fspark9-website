import ReportGate from "@/components/spark/gate/ReportGate";
import CutButton from "@/components/brand/CutButton";
import CutWord from "@/components/brand/CutWord";
import Portrait from "@/components/brand/Portrait";
import TextLink from "@/components/brand/TextLink";
import Psd3Text from "@/components/spark/report/psd3/Psd3Text";
import { wrap } from "@/components/spark/report/ReportParts";
import RetailBars from "@/components/spark/report/retail/RetailBars";
import RetailCalc from "@/components/spark/report/retail/RetailCalc";
import RetailCamps from "@/components/spark/report/retail/RetailCamps";
import RetailFigures from "@/components/spark/report/retail/RetailFigures";
import RetailLadder from "@/components/spark/report/retail/RetailLadder";
import RetailLines from "@/components/spark/report/retail/RetailLines";
import RetailMap from "@/components/spark/report/retail/RetailMap";
import RetailOpen from "@/components/spark/report/retail/RetailOpen";
import RetailProducts from "@/components/spark/report/retail/RetailProducts";
import RetailReading from "@/components/spark/report/retail/RetailReading";
import RetailStory from "@/components/spark/report/retail/RetailStory";
import RetailTimeline from "@/components/spark/report/retail/RetailTimeline";
import RetailVoice from "@/components/spark/report/retail/RetailVoice";
import type { RetailCamp, RetailEpisodeProps, RetailHead } from "@/types/content";

type Tone = "paper" | "white";

const band = (tone: Tone) => `scroll-mt-[150px] ${tone === "white" ? "bg-white" : "bg-paper"} py-[clamp(56px,8vw,96px)]`;
const mono = "font-mono text-[12px] leading-[1.4] font-medium tracking-[0.08em] uppercase";
const h3 = "m-0 mb-2.5 font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em]";

/**
 * Sektör raporu Nº 08 Almanya bireysel bankacılık (layout "retail",
 * metin Spark/sector reports/almanya-bireysel/, tasarım aynı klasördeki
 * prototip). Açılış ve 01 Tek ekranda harita (cephe hattı dahil) herkese
 * açık; 02'den sonrası bülten kapısının arkasında (Studio'da "Devamı
 * bültenle açılsın" açıksa). Etkileşimli parçalar client yapraklar; geri
 * kalanı server. Sayfada sonsuz dönen bir şey yok: sayılar, çizgiler,
 * daireler, çubuklar, basamaklar ve kareler bir kez oynar.
 */
export default function RetailEpisode({ report, locale, gate, portraitSrc, portraitAlt }: RetailEpisodeProps) {
  const { hero, short, map, photo, war, camps, products, front, story, voice, open, note, close, sources, readingLabel, calcLabel, questionLabel } = report;
  const t = sources.sourceTemplate;
  const text = (s: string) => <Psd3Text text={s} template={t} />;
  const campNames = Object.fromEntries(map.camps.map((c) => [c.key, c.name])) as Record<RetailCamp, string>;

  const head = (h: RetailHead, id: string) => (
    <>
      <p className={`${mono} m-0 mb-3.5 text-stone`}>
        {h.index && <>{h.index} </>}
        {h.label}
      </p>
      <h2 id={id} className="m-0 mb-[18px] max-w-[22ch] font-display text-[clamp(26px,3.4vw,40px)] leading-[1.08] font-bold tracking-[-0.025em] text-balance">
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
          <p className={`${mono} m-0 mt-[clamp(32px,6vw,72px)] mb-3.5 text-dust`}>{hero.kicker}</p>
          <h1 className="m-0 max-w-[13ch] font-display text-[clamp(44px,7vw,96px)] leading-[0.95] font-extrabold tracking-[-0.04em]">
            {hero.titleLead} <CutWord>{hero.titleCut}</CutWord>
          </h1>
          <p className="mt-7 mb-14 max-w-[62ch] text-paper">{hero.sub}</p>
          <RetailFigures figures={hero.figures} locale={locale} template={t} variant="hero" />
        </div>
      </header>

      {/* 01 Tek ekranda harita */}
      <section id="short" aria-labelledby="short-title" className={band("paper")}>
        <div className={wrap}>
          {head(short.head, "short-title")}
          <ul className="m-0 mb-10 grid list-none grid-cols-1 gap-x-12 gap-y-5 p-0 min-[801px]:grid-cols-2">
            {short.items.map((item) => (
              <li key={item.title} className="relative pl-[22px] before:absolute before:top-[0.6em] before:left-0 before:size-2 before:bg-ink before:content-['']">
                <b className="block">{item.title}</b> {text(item.text)}
              </li>
            ))}
          </ul>
          <RetailReading label={readingLabel} text={short.reading} template={t} />
          <RetailMap map={map} calcLabel={calcLabel} template={t} />
        </div>
      </section>

      <ReportGate gate={gate} locale={locale}>
        {/* 02 Pazarın fotoğrafı */}
        <section id="photo" aria-labelledby="photo-title" className={band("white")}>
          <div className={wrap}>
            {head(photo.head, "photo-title")}
            <RetailLines photo={photo} locale={locale} template={t} />
            <div className="my-10 grid grid-cols-1 gap-6 min-[861px]:grid-cols-3">
              {photo.pillars.map((p) => (
                <div key={p.title} className="min-w-0 border-t-2 border-ink bg-paper p-[22px]">
                  <h3 className={h3}>{p.title}</h3>
                  <ul className="m-0 mt-2 list-none p-0">
                    {p.rows.map((r) => (
                      <li key={r} className="border-b border-rule py-1.5 text-[15px] last:border-b-0">
                        {r}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2">{text(p.refs)}</div>
                </div>
              ))}
            </div>
            <RetailFigures figures={photo.figures} locale={locale} template={t} variant="band" />
            <RetailReading label={readingLabel} text={photo.reading} template={t} onWhite />
          </div>
        </section>

        {/* 03 Mevduat savaşı */}
        <section id="war" aria-labelledby="war-title" className={band("paper")}>
          <div className={wrap}>
            {head(war.head, "war-title")}
            <ol className="m-0 mb-14 grid list-none grid-cols-1 border-l-2 border-ink p-0 pl-[18px] min-[761px]:grid-cols-4 min-[761px]:border-t-2 min-[761px]:border-l-0 min-[761px]:pl-0">
              {war.rates.map((r, i) => (
                <li
                  key={r.date}
                  className={`relative pb-4 before:absolute before:top-1 before:-left-[25px] before:size-3 before:content-[''] min-[761px]:pt-4 min-[761px]:pr-4 min-[761px]:pb-0 min-[761px]:before:-top-[7px] min-[761px]:before:left-0 ${i === war.rates.length - 1 ? "before:border-2 before:border-ink before:bg-paper" : "before:bg-ink"}`}
                >
                  <div className={mono}>{r.date}</div>{" "}
                  <p className="mt-1.5 mb-0 text-[15px]">
                    {r.text}
                    {r.refs && <> {text(r.refs)}</>}
                  </p>
                </li>
              ))}
            </ol>
            <RetailBars bars={war.bars} template={t} />
            <RetailCalc calc={war.calc} locale={locale} template={t} />
            <h3 className={h3}>{war.weaponsTitle}</h3>
            <div className="mt-[18px] mb-14 grid grid-cols-1 gap-6 min-[861px]:grid-cols-3">
              {war.weapons.map((w) => (
                <div key={w.title} className="min-w-0 border-t-2 border-ink pt-3.5">
                  <h4 className="m-0 mb-2.5 font-display text-[20px] leading-[1.15] font-bold tracking-[-0.02em]">{w.title}</h4>
                  <p className="m-0 text-[15px]">
                    {w.text} {text(w.refs)}
                  </p>
                </div>
              ))}
            </div>
            <h3 className={h3}>{war.whyTitle}</h3>
            <ol className="m-0 mt-[22px] grid list-none grid-cols-1 gap-x-12 gap-y-7 p-0 min-[801px]:grid-cols-2">
              {war.why.map((w, i) => (
                <li key={w.title} className="relative pl-11">
                  <span aria-hidden="true" className="absolute -top-1 left-0 font-display text-[28px] font-extrabold">
                    {i + 1}
                  </span>
                  <b className="block">{w.title}</b> {w.text} {text(w.refs)}
                </li>
              ))}
            </ol>
            <RetailReading label={readingLabel} text={war.reading} template={t} big />
          </div>
        </section>

        {/* 04 Kim nerede duruyor */}
        <section id="camps" aria-labelledby="camps-title" className={band("white")}>
          <div className={wrap}>
            {head(camps.head, "camps-title")}
            <RetailCamps camps={camps} campNames={campNames} readingLabel={readingLabel} template={t} />
            <RetailLadder ladder={camps.ladder} template={t} />
          </div>
        </section>

        {/* 05 Ürünler yakından */}
        <section id="products" aria-labelledby="products-title" className={band("paper")}>
          <div className={wrap}>
            {head(products.head, "products-title")}
            <RetailProducts products={products} locale={locale} readingLabel={readingLabel} calcLabel={calcLabel} template={t} />
          </div>
        </section>

        {/* 06 Trade Republic cephesi */}
        <section id="front" aria-labelledby="front-title" className={band("white")}>
          <div className={wrap}>
            {head(front.head, "front-title")}
            <RetailTimeline front={front} template={t} />
            <div className="grid grid-cols-1 gap-6 min-[861px]:grid-cols-3">
              {front.cards.map((c) => (
                <div key={c.title} className="min-w-0 border-t-2 border-ink bg-paper p-[22px]">
                  <h3 className={h3}>{c.title}</h3>
                  <p className="m-0 text-[15px]">
                    {c.text} {text(c.refs)}
                  </p>
                </div>
              ))}
            </div>
            <RetailReading label={readingLabel} text={front.reading} template={t} onWhite />
          </div>
        </section>

        {/* 07 Kullanıcı hikayesi */}
        <section id="story" aria-labelledby="story-title" className={band("paper")}>
          <div className={wrap}>
            {head(story.head, "story-title")}
            <RetailStory story={story} questionLabel={questionLabel} template={t} />
          </div>
        </section>

        {/* 08 Müşterinin sesi */}
        <section id="voice" aria-labelledby="voice-title" className={band("white")}>
          <div className={wrap}>
            {head(voice.head, "voice-title")}
            <RetailFigures figures={voice.figures} locale={locale} template={t} variant="band" />
            <RetailVoice voice={voice} template={t} />
            <RetailReading label={readingLabel} text={voice.reading} template={t} onWhite />
          </div>
        </section>

        {/* 09 Açık kalan alanlar */}
        <section id="open" aria-labelledby="open-title" className={band("paper")}>
          <div className={wrap}>
            {head(open.head, "open-title")}
            <RetailOpen open={open} campNames={campNames} template={t} />
            <RetailReading label={readingLabel} text={open.reading} template={t} />
          </div>
        </section>

        {/* 10 fspark9 notu */}
        <section id="note" aria-labelledby="note-title" className={band("white")}>
          <div className={`${wrap} grid grid-cols-1 items-start gap-10 min-[701px]:grid-cols-[200px_minmax(0,1fr)]`}>
            <Portrait alt={portraitAlt} src={portraitSrc} sizes="200px" className="relative size-[140px] min-[701px]:size-[200px]" />
            <div className="min-w-0">
              {head(note.head, "note-title")}
              <ol className="m-0 mb-5 list-decimal pl-[22px]">
                {note.questions.map((q) => (
                  <li key={q} className="mb-3 text-[18px]">
                    {q}
                  </li>
                ))}
              </ol>
              <p className={`${mono} m-0`}>{note.signature}</p>
            </div>
          </div>
        </section>

        {/* Ink kapanış */}
        <section className="on-ink bg-ink py-[clamp(56px,8vw,96px)] text-paper">
          <div className={wrap}>
            <h2 className="m-0 mb-[18px] max-w-[20ch] font-display text-[clamp(26px,3.4vw,40px)] leading-[1.08] font-bold tracking-[-0.025em] text-balance">{close.title}</h2>
            <p className="m-0 max-w-[62ch] text-paper">{close.text}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <CutButton label={close.bookLabel} />{" "}
              <TextLink href={{ pathname: "/services/[slug]", params: { slug: close.serviceSlug } }} label={close.serviceLabel} ground="ink" />{" "}
              <a href="#story" className="inline-flex min-h-11 items-center text-paper underline underline-offset-[5px]">
                {close.storyLabel}
              </a>
            </div>
          </div>
        </section>

        {/* Kaynaklar */}
        <section id="sources" aria-labelledby="sources-title" className={band("paper")}>
          <div className={wrap}>
            <h2 id="sources-title" className="m-0 mb-[18px] font-display text-[clamp(26px,3.4vw,40px)] leading-[1.08] font-bold tracking-[-0.025em]">
              {sources.head.title}
            </h2>
            <p className="m-0 text-[14px] leading-[1.5] text-stone">{sources.intro}</p>
            <ol className="mt-4 mb-0 list-decimal pl-9 text-[13px] leading-[1.45] text-stone min-[801px]:[column-gap:48px] min-[801px]:[columns:2]">
              {sources.items.map((s, i) => (
                <li key={i} id={`source-${i + 1}`} className="mb-2 scroll-mt-[150px] [break-inside:avoid] target:bg-flare target:text-ink">
                  {s.parts.map((p) => (
                    <span key={p.label}>
                      {p.label}{" "}
                      {p.href && (
                        <a href={p.href} target="_blank" rel="noopener" className="[overflow-wrap:anywhere]">
                          {p.href}
                        </a>
                      )}
                    </span>
                  ))}
                </li>
              ))}
            </ol>
          </div>
        </section>
      </ReportGate>
    </div>
  );
}
