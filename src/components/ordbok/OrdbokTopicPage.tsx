import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbJsonLd, getCollectionPageJsonLd } from "@/lib/structured-data";
import {
  getOrdbokHref,
  getOrdbokTopicEntries,
  keepsOrdbokTermPage,
  ordbokTopics,
  type OrdbokTopic,
} from "@/lib/ordbok-topics";
import { getOrdbokArticle } from "@/data/ordbok-articles";
import { ordbokExamples } from "@/data/ordbok-examples";

export function OrdbokTopicPage({ topic }: { topic: OrdbokTopic }) {
  const entries = getOrdbokTopicEntries(topic);
  const path = `/ordbok/${topic.slug}`;

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={getBreadcrumbJsonLd([
        { name: "Ordbok", path: "/ordbok" },
        { name: topic.title, path },
      ])} />
      <JsonLd data={getCollectionPageJsonLd({
        name: topic.title,
        description: topic.description,
        path,
        items: entries.map((entry) => ({
          name: entry.term,
          description: entry.definition,
          path: getOrdbokHref(entry.slug),
        })),
      })} />
      <Link href="/ordbok" className="text-sm font-medium text-orange-600 hover:text-orange-700">
        ← Tilbake til ordboken
      </Link>
      <header className="mt-3 border-b border-stone-200 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">{topic.title}</h1>
        <p className="mt-3 leading-relaxed text-stone-600">{topic.intro}</p>
      </header>
      <nav aria-label="Begreper i dette temaet" className="mt-6 rounded-xl border border-stone-200 bg-stone-50 p-4">
        <h2 className="text-sm font-semibold text-stone-900">Hopp til begrep</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {entries.map((entry) => (
            <li key={entry.slug}>
              <a href={`#${entry.slug}`} className="text-sm font-medium text-orange-700 hover:underline">{entry.term}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-8 divide-y divide-stone-200">
        {entries.map((entry) => {
          const article = getOrdbokArticle(entry.slug);
          const example = ordbokExamples[entry.slug];
          return (
            <section key={entry.slug} id={entry.slug} className="scroll-mt-28 py-6 first:pt-0">
              <h2 className="text-xl font-semibold text-stone-900">{entry.term}</h2>
              <p className="mt-2 leading-relaxed text-stone-600">{entry.definition}</p>
              {example && (
                <p className="mt-3 rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-3 text-sm leading-relaxed text-stone-700">
                  <strong>Eksempel:</strong> {example}
                </p>
              )}
              {keepsOrdbokTermPage(entry.slug) && (
                <Link href={getOrdbokHref(entry.slug)} className="mt-3 inline-block text-sm font-medium text-orange-600 hover:text-orange-700 hover:underline">
                  Les mer om {entry.term.toLowerCase()} {article ? "med forklaring og eksempel" : ""}
                </Link>
              )}
            </section>
          );
        })}
      </div>
      <section className="mt-8 border-t border-stone-200 pt-6">
        <h2 className="text-lg font-semibold text-stone-900">Regn videre og les mer</h2>
        <ul className="mt-3 space-y-2">
          {topic.links.map((link) => (
            <li key={link.href}>
              {link.href.startsWith("https://") ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="font-medium text-orange-600 hover:underline">{link.label}</a>
              ) : (
                <Link href={link.href} className="font-medium text-orange-600 hover:underline">{link.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </section>
      <nav aria-label="Andre temaer i ordboken" className="mt-8 border-t border-stone-200 pt-6">
        <h2 className="text-lg font-semibold text-stone-900">Andre temaer</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ordbokTopics.filter((item) => item.slug !== topic.slug).map((item) => (
            <Link key={item.slug} href={`/ordbok/${item.slug}`} className="rounded-full border border-stone-200 px-3 py-1.5 text-sm font-medium text-stone-700 hover:border-orange-300 hover:text-orange-700">
              {item.title}
            </Link>
          ))}
        </div>
      </nav>
    </article>
  );
}
