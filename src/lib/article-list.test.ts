import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { guider } from "../data/guider";
import { hasGuideArticle } from "../data/guide-articles";
import { primaryNav, secondaryNav, isNavActive } from "../data/nav";
import { filterArticles, sortArticles } from "./article-list";
import { publicRoutes } from "./site";

describe("redaksjonell navigasjon", () => {
  const articles = guider.filter(article => article.status === "published" && hasGuideArticle(article.slug));
  const paths = new Set(publicRoutes.map(route => route.path));

  it("beholder alle publiserte artikkel-URL-er", () => {
    for (const article of articles) assert(paths.has(`/guider/${article.slug}`));
    assert.deepEqual(filterArticles(articles, "all"), articles);
  });

  it("fordeler artiklene uten duplikater i kategoriene", () => {
    const guides = filterArticles(articles, "guide");
    const news = filterArticles(articles, "aktuelt");
    const reviews = filterArticles(articles, "test");
    assert(guides.some(article => article.slug === "bsu-eller-fond"));
    assert(news.some(article => article.slug === "trippel-trumf"));
    assert(reviews.some(article => article.slug === "penni-den-store-utfordreren"));
    assert.deepEqual([...guides, ...news, ...reviews].map(article => article.slug).sort(), articles.map(article => article.slug).sort());
  });

  it("sorterer etter siste oppdatering uten å endre originaldata", () => {
    const sorted = sortArticles(articles);
    assert.equal(sorted.length, articles.length);
    assert.notEqual(sorted, articles);
    for (let i = 1; i < sorted.length; i++) {
      assert(sorted[i-1].updatedAt >= sorted[i].updatedAt);
    }
  });

  it("har fire hovedpunkter, gyldige destinationssider og samlet bonusnavigasjon", () => {
    assert.deepEqual(primaryNav.map(item => item.label), ["Artikler", "Verktøy", "Bonus & Tilbud", "Formuesbyggere"]);
    for (const item of [...primaryNav, ...secondaryNav]) assert(paths.has(item.href));
    assert(isNavActive("/tilbud", "/fordeler"));
    assert(isNavActive("/fordeler/trumf", "/fordeler"));
    assert(isNavActive("/guider/trippel-trumf", "/guider"));
    assert(!isNavActive("/ordbok", "/fordeler"));
    assert(!isNavActive("/tilbud", "/verktoy"));
  });
});
