import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { OrdbokList } from "@/components/ordbok/OrdbokList";
import { HubCrossLinks } from "@/components/seo/HubCrossLinks";
import { HubPageSeo } from "@/components/seo/HubPageSeo";
import { FORMUESBYGGERE_TITLE } from "@/data/formuesbyggere-labels";
import { getOrdbok } from "@/lib/content";
import { getOrdbokHref, getOrdbokTopicEntries, ordbokTopics } from "@/lib/ordbok-topics";
import { sortOrdbokEntries } from "@/lib/ordbok";
import { createPageMetadata } from "@/lib/seo";

const pageDescription =
  "Norsk økonomiordbok med forklaringer på begreper som realrente, nettoformue, BSU, inflasjon, egenkapital, prosent og annuitetslån.";

export const metadata: Metadata = createPageMetadata({
  title: "Økonomiordbok: begreper forklart",
  description: pageDescription,
  path: "/ordbok",
  keywords: [
    "økonomiordbok",
    "finansbegreper",
    "realrente",
    "nettoformue",
    "egenkapital",
    "inflasjon",
    "annuitetslån",
    "prosent",
  ],
});

interface OrdbokPageProps {
  searchParams: Promise<{
    q?: string | string[];
  }>;
}

function first(value?: string | string[]): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * CMS/ADMIN: Ordbokbegreper administreres via getOrdbok().
 * Hele listen rendres som HTML. Søk filtrerer allerede rendret innhold.
 */
export default async function OrdbokPage({ searchParams }: OrdbokPageProps) {
  const params = await searchParams;
  const query = first(params.q)?.trim() ?? "";
  const entries = sortOrdbokEntries(getOrdbok());

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <HubPageSeo
        name="Ordbok"
        description={pageDescription}
        path="/ordbok"
        items={entries.map((entry) => ({
          name: entry.term,
          path: getOrdbokHref(entry.slug),
          description: entry.definition,
        }))}
      />

      <PageHeader
        title="Ordbok"
        description="Forklaringer på økonomiske begreper, med praktiske eksempler. Bla etter tema eller søk etter et bestemt begrep."
      />

      <p className="mb-6 text-sm text-stone-600">
        Se også{" "}
        <Link
          href="/ordbok/sitater"
          className="font-medium text-orange-600 hover:text-orange-700"
        >
          sitater fra formuesbyggerne
        </Link>
        .
      </p>

      <nav aria-label="Ordbokens temaer" className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ordbokTopics.map((topic) => (
          <Link key={topic.slug} href={`/ordbok/${topic.slug}`} className="rounded-xl border border-stone-200 bg-white p-4 hover:border-orange-300">
            <h2 className="font-semibold text-stone-900">{topic.title}</h2>
            <p className="mt-1 text-sm leading-snug text-stone-600">{topic.description}</p>
            <p className="mt-2 text-xs font-medium text-orange-700">{getOrdbokTopicEntries(topic).length} begreper →</p>
          </Link>
        ))}
      </nav>

      <OrdbokList entries={entries} entryLinks={Object.fromEntries(entries.map((entry) => [entry.slug, getOrdbokHref(entry.slug)]))} initialQuery={query} />

      <HubCrossLinks
        links={[
          { href: "/guider", label: "Artikler" },
          { href: "/ordbok/formue-og-okonomi#prosent", label: "Prosent" },
          { href: "/formuesbyggere", label: FORMUESBYGGERE_TITLE },
        ]}
      />
    </div>
  );
}
