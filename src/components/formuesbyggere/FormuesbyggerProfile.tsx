import Link from "next/link";
import { BuffettCompoundCalculator } from "./BuffettCompoundCalculator";
import {
  BUILD_TYPE_LABELS,
  FORMUESBYGGERE_TITLE,
  INDUSTRY_LABELS,
  REGION_LABELS,
} from "@/data/formuesbyggere-labels";
import { WEALTH_SOURCE_LABELS } from "@/data/formuesbygger-articles/helpers";
import type { Formuesbygger } from "@/types/formuesbygger";
import type { FormuesbyggerArticle } from "@/types/formuesbygger";
import { Tag } from "@/components/ui/Tag";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { QuoteDisplay } from "@/components/sitater/QuoteDisplay";
import { WealthEstimateCard } from "@/components/formuesbyggere/WealthEstimateCard";
import { FormuesbyggerFactCards } from "@/components/formuesbyggere/FormuesbyggerFactCards";
import { FormuesbyggerBodySections } from "@/components/formuesbyggere/FormuesbyggerBodySections";
import { FormuesbyggerLifecycle } from "@/components/formuesbyggere/FormuesbyggerLifecycle";
import { RelatedFormuesbyggere } from "@/components/formuesbyggere/RelatedFormuesbyggere";
import { ArticleSources } from "@/components/formuesbyggere/ArticleSources";
import { getProfileQuotes } from "@/lib/sitater-filter";
import { createOrdbokLinker } from "@/lib/ordbok-inline";
import { renderTextWithLinks } from "@/lib/rich-text";

interface FormuesbyggerProfileProps {
  profile: Formuesbygger;
  article: FormuesbyggerArticle;
  related: Formuesbygger[];
}

function TimelineSection({
  article,
}: {
  article: FormuesbyggerArticle;
}) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-stone-900">Tidslinje</h2>
      <ol className="mt-4 space-y-4">
        {article.timeline.map((event) => (
          <li key={`${event.date}-${event.title}`} className="flex gap-4">
            <time
              dateTime={event.date}
              className="w-24 shrink-0 text-sm font-semibold tabular-nums text-orange-700 sm:w-28"
            >
              {event.date}
            </time>
            <div>
              <p className="font-medium text-stone-900">{event.title}</p>
              {event.description && (
                <p className="mt-1 leading-relaxed text-stone-600">
                  {renderTextWithLinks(event.description)}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FormuesbyggerProfile({
  profile,
  article,
  related,
}: FormuesbyggerProfileProps) {
  const isBuffett = article.slug === "warren-buffett";
  const quotes = getProfileQuotes(article.quotes);
  const linkOrdbok = createOrdbokLinker(3);
  const withTerms = (text: string) => renderTextWithLinks(linkOrdbok(text));
  const shortAnswerParagraphs = article.shortAnswer
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const showFactCards = Boolean(article.factCards?.length);
  const lateTimeline = article.timelinePlacement === "late";
  const showStandardSections = !article.hideStandardSections;

  return (
    <article>
      <Link
        href="/formuesbyggere"
        className="text-sm font-medium text-orange-600 hover:text-orange-700"
      >
        ← Tilbake til {FORMUESBYGGERE_TITLE.toLowerCase()}
      </Link>

      <header className={`mt-3 border-b border-stone-200 pb-6 ${isBuffett ? "grid gap-6 sm:grid-cols-[1fr_11rem] sm:items-center" : ""}`}>
        <div>
        <div className="mb-2 flex flex-wrap gap-1.5">
          <Tag variant="accent">{REGION_LABELS[profile.region]}</Tag>
          <Tag>{INDUSTRY_LABELS[profile.industry]}</Tag>
          <Tag variant="muted">{BUILD_TYPE_LABELS[profile.buildType]}</Tag>
        </div>
        {isBuffett && <p className="mt-4 text-sm font-semibold text-orange-700">Investeringslegenden fra Omaha</p>}
        {!article.pageTitle && !isBuffett && (
          <p className="text-sm font-medium text-orange-700">{article.seoAngle}</p>
        )}
        <h1 className={`mt-1 font-bold tracking-tight text-stone-900 ${isBuffett ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}>
          {article.pageTitle ?? profile.name}
        </h1>
        <FormuesbyggerLifecycle profile={profile} className="mt-2" />
        <p className="mt-2 text-sm text-stone-500">
          {article.readTimeMinutes} min lesetid
        </p>
        {isBuffett && <p className="mt-4 max-w-prose leading-relaxed text-stone-600">Fra et tekstilselskap i krise til et av USAs største konglomerater. Historien om Warren Buffett er også historien om tålmodighet, eierskap og seks tiår med kapitalallokering.</p>}
        </div>
        {isBuffett && (
          <figure className="w-full max-w-48 sm:max-w-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/warren-buffett.jpg" alt="Warren Buffett under SelectUSA Investment Summit i 2015" width={818} height={1090} className="aspect-[3/4] w-full rounded-xl object-cover grayscale" referrerPolicy="no-referrer" />
            <figcaption className="mt-2 text-xs leading-relaxed text-stone-500">Foto: USA International Trade Administration, 2015. <a href="https://commons.wikimedia.org/wiki/File:Warren_Buffett_at_the_2015_SelectUSA_Investment_Summit_(cropped).jpg" className="underline">Wikimedia Commons</a> · <a href="https://creativecommons.org/publicdomain/mark/1.0/" className="underline">Public domain</a>. Beskåret, vist i svart-hvitt.</figcaption>
          </figure>
        )}
      </header>

      {showFactCards ? (
        <FormuesbyggerFactCards
          cards={article.factCards!}
          note={article.factCardsNote}
        />
      ) : (
        <WealthEstimateCard profile={profile} />
      )}

      <div className="mt-8 space-y-8">
        <section className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-4 sm:px-5">
          <h2 className="text-lg font-semibold text-stone-900">Kort svar</h2>
          {shortAnswerParagraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 80)}
              className="mt-3 leading-relaxed text-stone-700"
            >
              {withTerms(paragraph)}
            </p>
          ))}
        </section>

        {/* Haaland ad temporarily disabled pending AdSense approval. Re-enable HaalandAd after approval. */}

        {isBuffett && (
          <>
            <section className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-stone-900">Avkastningen som skrev historie</h2>
              <p className="mt-2 text-sm text-stone-600">Gjennomsnittlig geometrisk årlig avkastning, 1965–2025</p>
              <div className="mt-5 space-y-4">
                {[{ name: "Berkshire Hathaway", value: "19,7 %", width: "98.5%", color: "bg-orange-600" }, { name: "S&P 500 med utbytte", value: "10,5 %", width: "52.5%", color: "bg-stone-400" }].map(item => (
                  <div key={item.name}>
                    <div className="flex items-baseline justify-between gap-3 text-sm font-medium text-stone-900"><span>{item.name}</span><span className="tabular-nums">{item.value}</span></div>
                    <div className="mt-2 h-3 overflow-hidden rounded-full bg-stone-100"><div className={`h-full rounded-full ${item.color}`} style={{ width: item.width }} /></div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-4 border-t border-stone-200 pt-5 sm:grid-cols-2">
                <div><p className="text-2xl font-bold tabular-nums text-stone-900">6 099 294 %</p><p className="text-sm text-stone-600">Berkshires samlede kursøkning</p></div>
                <div><p className="text-2xl font-bold tabular-nums text-stone-900">46 061 %</p><p className="text-sm text-stone-600">S&P 500 samlet, med utbytte</p></div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-stone-500">Samlet avkastning fra utgangen av 1964 til utgangen av 2025, i USD. Berkshire måles som markedsverdi per aksje. Historisk avkastning er ingen garanti. Kilde: <a className="text-orange-700 underline" href="https://www.berkshirehathaway.com/2025ar/2025ar.pdf#page=24">Berkshire Hathaways årsrapport 2025, side 20</a>.</p>
            </section>
            <BuffettCompoundCalculator />
          </>
        )}

        {article.bodySections && article.bodySections.length > 0 && (
          <FormuesbyggerBodySections
            sections={article.bodySections}
            withTerms={withTerms}
          />
        )}

        {!lateTimeline && <TimelineSection article={article} />}

        {showStandardSections && (
          <>
            <section>
              <h2 className="text-lg font-semibold text-stone-900">
                Hvor kom formuen fra?
              </h2>
              <dl className="mt-4 space-y-4">
                {article.wealthSources.map((source) => (
                  <div key={source.category}>
                    <dt className="text-sm font-semibold text-stone-900">
                      {WEALTH_SOURCE_LABELS[source.category]}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-stone-600">
                      {withTerms(source.description)}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {article.ownershipVsControl && (
              <section>
                <h2 className="text-lg font-semibold text-stone-900">
                  Eierskap versus kontroll
                </h2>
                {article.ownershipVsControl.split(/\n\s*\n/).map((paragraph) => (
                  <p key={paragraph} className="mt-3 leading-relaxed text-stone-600">
                    {paragraph.split(/\*\*([^*]+)\*\*/g).map((part, index) =>
                      index % 2 ? <strong key={index}>{withTerms(part)}</strong> : withTerms(part),
                    )}
                  </p>
                ))}
              </section>
            )}

            <section className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-4 sm:px-5">
              <h2 className="text-lg font-semibold text-stone-900">
                Det avgjørende grepet
              </h2>
              <p className="mt-3 leading-relaxed text-stone-700">
                {withTerms(article.decisiveMove)}
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-stone-900">
                Hva kunne gått galt?
              </h2>
              <ul className="mt-4 space-y-2">
                {article.whatCouldGoWrong.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 leading-relaxed text-stone-600"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                    <span>{renderTextWithLinks(item)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-stone-900">
                Myte mot virkelighet
              </h2>
              <div className="mt-4 space-y-4">
                {article.mythVsReality.map((pair) => (
                  <div
                    key={pair.myth}
                    className="rounded-xl border border-stone-200 px-4 py-3"
                  >
                    <p className="text-sm font-medium text-stone-500">Myte</p>
                    <p className="mt-1 text-stone-700">{renderTextWithLinks(pair.myth)}</p>
                    <p className="mt-3 text-sm font-medium text-stone-500">
                      Virkelighet
                    </p>
                    <p className="mt-1 leading-relaxed text-stone-700">
                      {withTerms(pair.reality)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-4">
              <h2 className="text-lg font-semibold text-stone-900">
                Hva kan en vanlig person faktisk lære?
              </h2>
              <ul className="mt-4 space-y-2">
                {article.personalLessons.map((lesson) => (
                  <li
                    key={lesson}
                    className="flex gap-3 leading-relaxed text-stone-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                    <span>{withTerms(lesson)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {article.faq && article.faq.length > 0 && (
          <section id="vanlige-sporsmal">
            <h2 className="text-lg font-semibold text-stone-900">
              Vanlige spørsmål
            </h2>
            <dl className="mt-4 space-y-4">
              {article.faq.map((item) => (
                <div key={item.question}>
                  <dt className="font-medium text-stone-900">{item.question}</dt>
                  <dd className="mt-1.5 leading-relaxed text-stone-600">
                    {withTerms(item.answer)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {lateTimeline && <TimelineSection article={article} />}
      </div>

      {quotes && quotes.length > 0 && (
        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-lg font-semibold text-stone-900">
              Sitater og mottoer
            </h2>
            <Link
              href="/ordbok/sitater"
              className="text-sm font-medium text-orange-600 hover:text-orange-700"
            >
              Alle sitater →
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {quotes.map((quote) => (
              <QuoteDisplay key={quote.text} quote={quote} compact />
            ))}
          </div>
        </section>
      )}

      <ArticleSources
        sources={article.sources}
        lastVerified={article.lastVerified}
      />

      {article.relatedLinks && article.relatedLinks.length > 0 && (
        <RelatedLinks links={article.relatedLinks} />
      )}

      <RelatedFormuesbyggere current={profile} related={related} />
    </article>
  );
}
