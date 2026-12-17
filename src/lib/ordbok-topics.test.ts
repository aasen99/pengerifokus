import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ordbok } from "../data/ordbok";
import { ordbokArticles } from "../data/ordbok-articles";
import { ordbokExamples } from "../data/ordbok-examples";
import {
  getOrdbokHref,
  getOrdbokTopicEntries,
  keepsOrdbokTermPage,
  ordbokRedirects,
  ordbokTopics,
} from "./ordbok-topics";
import { publicRoutes } from "./site";

describe("tematisk ordbok", () => {
  const entries = ordbok.filter((entry) => entry.status === "published");
  const publicPaths = new Set(publicRoutes.map((route) => route.path));

  it("plasserer alle eksisterende begreper nøyaktig én gang", () => {
    const topics = ordbokTopics.flatMap((topic) => getOrdbokTopicEntries(topic).map((entry) => entry.slug));
    assert.equal(topics.length, entries.length);
    assert.equal(new Set(topics).size, entries.length);
    assert.deepEqual([...topics].sort(), entries.map((entry) => entry.slug).sort());
  });

  it("bevarer fagartikler, trafikk og første-side-rangering", () => {
    for (const slug of [...Object.keys(ordbokArticles), "disponibel-inntekt", "snoballmetode"]) {
      assert.equal(keepsOrdbokTermPage(slug), true);
      assert.equal(getOrdbokHref(slug), `/ordbok/${slug}`);
      assert(publicPaths.has(getOrdbokHref(slug)));
    }
    assert(publicPaths.has("/ordbok/sitater"));
  });

  it("gir flyttede begreper eksempel, permanent redirect og gyldig anker", () => {
    for (const entry of entries.filter((entry) => !keepsOrdbokTermPage(entry.slug))) {
      assert(ordbokExamples[entry.slug], entry.slug);
      const rule = ordbokRedirects.find((redirect) => redirect.source === `/ordbok/${entry.slug}`);
      assert(rule);
      const [path, anchor] = rule.destination.split("#");
      assert.equal(anchor, entry.slug);
      assert.equal(rule.permanent, true);
      assert.equal(rule.destination, getOrdbokHref(entry.slug));
      assert(publicPaths.has(path));
      assert(!publicPaths.has(rule.source));
    }
    assert.equal(ordbokRedirects.length, entries.filter((entry) => !keepsOrdbokTermPage(entry.slug)).length);
  });

  it("publiserer hver temaside og lenker til eksisterende ruter", () => {
    for (const topic of ordbokTopics) {
      assert(publicPaths.has(`/ordbok/${topic.slug}`));
      for (const link of topic.links.filter((link) => link.href.startsWith("/"))) {
        assert(publicPaths.has(link.href), link.href);
      }
    }
  });
});
