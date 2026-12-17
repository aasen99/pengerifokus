import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArticleList } from "@/components/guider/ArticleList";
import { sortArticles } from "@/lib/article-list";
import { HubCrossLinks } from "@/components/seo/HubCrossLinks";
import { HubPageSeo } from "@/components/seo/HubPageSeo";
import { getGuides } from "@/lib/content";
import { hasGuideArticle } from "@/data/guide-articles";
import { createPageMetadata } from "@/lib/seo";

const pageDescription =
  "Praktiske økonomiguider, aktuelle saker og vurderinger av banker og tjenester. Få oversikt over sparing, investering, gjeld, bolig og hverdagsøkonomi.";

export const metadata: Metadata = createPageMetadata({
  title: "Artikler og økonomiguider for hverdagen",
  description: pageDescription,
  path: "/guider",
  keywords: [
    "økonomiguider",
    "sparing guide",
    "fond",
    "bufferkonto",
    "gjeld",
    "prosentregning",
  ],
});

export default function GuiderPage() {
  const guides = getGuides();
  const listed = sortArticles(guides.filter((guide) => hasGuideArticle(guide.slug)));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <HubPageSeo
        name="Artikler"
        description={pageDescription}
        path="/guider"
        items={listed.map((guide) => ({
          name: guide.title,
          path: `/guider/${guide.slug}`,
          description: guide.description,
        }))}
      />

      <PageHeader
        title="Artikler"
        description="Guider, aktuelle saker og vurderinger som hjelper deg å ta bedre valg med pengene dine."
      />

      <ArticleList articles={listed} />

      <HubCrossLinks
        links={[
          { href: "/emner/bolig", label: "Emne: bolig" },
          { href: "/emner/gjeld", label: "Emne: gjeld" },
          { href: "/emner/sparing-og-investering", label: "Emne: sparing og investering" },
          { href: "/verktoy", label: "Kalkulatorer og verktøy" },
          { href: "/ordbok", label: "Økonomiordbok" },
        ]}
      />
    </div>
  );
}
