import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { OrdbokTopicPage } from "@/components/ordbok/OrdbokTopicPage";
import { getOrdbokHref, keepsOrdbokTermPage, ordbokTopics } from "@/lib/ordbok-topics";
import { JsonLd } from "@/components/seo/JsonLd";
import { OrdbokTermDetail } from "@/components/ordbok/OrdbokTermDetail";
import { getOrdbokArticle } from "@/data/ordbok-articles";
import { getOrdbok, getOrdbokBySlug } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import {
  getBreadcrumbJsonLd,
  getDefinedTermJsonLd,
} from "@/lib/structured-data";

interface OrdbokTermPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [
    ...ordbokTopics.map((topic) => ({ slug: topic.slug })),
    ...getOrdbok().filter((entry) => keepsOrdbokTermPage(entry.slug)).map((entry) => ({ slug: entry.slug })),
  ];
}

export async function generateMetadata({
  params,
}: OrdbokTermPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = ordbokTopics.find((item) => item.slug === slug);
  if (topic) return createPageMetadata({
    title: `${topic.title} – økonomiske begreper`,
    description: topic.description,
    path: `/ordbok/${topic.slug}`,
  });
  const entry = getOrdbokBySlug(slug);

  if (!entry || !keepsOrdbokTermPage(entry.slug)) return {};

  return createPageMetadata({
    title:
      slug === "regel-72"
        ? "Hva er Regel 72? Enkel forklaring"
        : `Hva er ${entry.term}?`,
    description: `${entry.term}: ${entry.definition}`,
    path: `/ordbok/${slug}`,
    keywords: [entry.term, entry.category, ...(entry.tags ?? [])],
  });
}

export default async function OrdbokTermPage({ params }: OrdbokTermPageProps) {
  const { slug } = await params;
  const topic = ordbokTopics.find((item) => item.slug === slug);
  if (topic) return <OrdbokTopicPage topic={topic} />;
  const entry = getOrdbokBySlug(slug);

  if (!entry) notFound();
  if (!keepsOrdbokTermPage(entry.slug)) permanentRedirect(getOrdbokHref(entry.slug));

  const article = getOrdbokArticle(entry.slug);
  const related = getOrdbok()
    .filter((item) => item.category === entry.category && item.slug !== entry.slug)
    .slice(0, 5);

  const path = `/ordbok/${entry.slug}`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ordbok", path: "/ordbok" },
          { name: entry.term, path },
        ])}
      />
      <JsonLd
        data={getDefinedTermJsonLd({
          term: entry.term,
          definition: entry.definition,
          path,
        })}
      />
      <OrdbokTermDetail entry={entry} related={related} article={article} />
    </div>
  );
}
