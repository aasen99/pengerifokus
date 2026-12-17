"use client";

import { useState } from "react";
import { ContentCard } from "@/components/ui/ContentCard";
import { filterArticles, getArticleKind, type ArticleFilter } from "@/lib/article-list";
import type { Guide } from "@/types/content";

const filters: { value: ArticleFilter; label: string }[] = [
  { value: "all", label: "Alle" },
  { value: "guide", label: "Guider" },
  { value: "aktuelt", label: "Aktuelt" },
  { value: "test", label: "Tester" },
];

const kindLabels = { guide: "Guide", aktuelt: "Aktuelt", test: "Test / vurdering" };

export function ArticleList({ articles }: { articles: Guide[] }) {
  const [filter, setFilter] = useState<ArticleFilter>("all");
  const visible = filterArticles(articles, filter);

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filtrer artikler">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              filter === value
                ? "border-stone-800 bg-stone-800 text-white"
                : "border-stone-200 bg-white text-stone-600 hover:border-orange-300 hover:text-stone-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} artikler vises</p>
      {filter === "test" && (
        <p className="mb-4 text-sm text-stone-600">Tester og redaksjonelle vurderinger av banker, apper og tjenester.</p>
      )}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => (
          <ContentCard
            key={article.id}
            title={article.title}
            description={article.description}
            meta={article.category}
            contentType={kindLabels[getArticleKind(article)]}
            actionLabel="Les artikkelen"
            href={`/guider/${article.slug}`}
          />
        ))}
      </div>
      {visible.length === 0 && <p className="text-sm text-stone-600">Ingen artikler i denne kategorien ennå.</p>}
    </>
  );
}
