import type { ArticleKind, Guide } from "@/types/content";

export type ArticleFilter = "all" | ArticleKind;

export function getArticleKind(article: Guide): ArticleKind {
  return article.articleKind ?? "guide";
}

export function sortArticles(articles: readonly Guide[]): Guide[] {
  return [...articles].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt) ||
    b.createdAt.localeCompare(a.createdAt),
  );
}

export function filterArticles(articles: readonly Guide[], filter: ArticleFilter): Guide[] {
  return articles.filter(article => filter === "all" || getArticleKind(article) === filter);
}
