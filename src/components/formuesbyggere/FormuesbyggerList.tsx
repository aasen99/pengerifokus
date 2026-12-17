"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { BUILD_TYPE_LABELS, FORMUE_DISCLAIMER, INDUSTRY_LABELS, REGION_LABELS } from "@/data/formuesbyggere-labels";
import {
  filterFormuesbyggere,
  filterFormuesbyggerStories,
  FORMUESBYGGER_SORT_OPTIONS,
  sortFormuesbyggere,
  type FormuesbyggerSortOption,
} from "@/lib/formuesbyggere";
import type {
  Formuesbygger,
  FormuesbyggerBuildType,
  FormuesbyggerIndustry,
  FormuesbyggerRegion,
  FormuesbyggerStory,
} from "@/types/formuesbygger";
import { Tag } from "@/components/ui/Tag";
import { WealthEstimateCard } from "@/components/formuesbyggere/WealthEstimateCard";
import { calculatorInputClassName } from "@/components/verktoy/calculator-ui";

interface FormuesbyggerListProps {
  entries: Formuesbygger[];
  articleSlugs: string[];
  stories?: FormuesbyggerStory[];
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-2.5 py-1 text-sm font-medium transition-colors ${
        active
          ? "bg-orange-600 text-white"
          : "bg-stone-100 text-stone-700 hover:bg-stone-200"
      }`}
    >
      {children}
    </button>
  );
}

export function FormuesbyggerList({
  entries,
  articleSlugs,
  stories = [],
}: FormuesbyggerListProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<FormuesbyggerRegion | null>(null);
  const [industry, setIndustry] = useState<FormuesbyggerIndustry | null>(null);
  const [buildType, setBuildType] = useState<FormuesbyggerBuildType | null>(
    null,
  );
  const [sort, setSort] = useState<FormuesbyggerSortOption>("wealth-desc");
  const articleSlugSet = useMemo(() => new Set(articleSlugs), [articleSlugs]);

  const filtered = useMemo(
    () =>
      sortFormuesbyggere(
        filterFormuesbyggere(entries, query, region, industry, buildType),
        sort,
      ),
    [entries, query, region, industry, buildType, sort],
  );
  const filteredStories = useMemo(
    () => filterFormuesbyggerStories(stories, query, region, industry, buildType),
    [stories, query, region, industry, buildType],
  );

  const hasFilters =
    query.trim().length > 0 ||
    region !== null ||
    industry !== null ||
    buildType !== null;

  const activeFilterCount = [region, industry, buildType].filter(Boolean).length;

  return (
    <div className="space-y-5">
      <details className="rounded-xl border border-stone-200 bg-stone-50">
        <summary className="cursor-pointer list-none px-4 py-2.5 text-sm text-stone-600 [&::-webkit-details-marker]:hidden">
          Om formuestallene ▾
        </summary>
        <p className="border-t border-stone-200 px-4 py-3 text-sm leading-relaxed text-stone-600">
          {FORMUE_DISCLAIMER}{" "}<Link href="/om/metode" className="font-medium text-orange-600 hover:underline">Se metode og kilder.</Link>
        </p>
      </details>

      <div className="rounded-xl border border-stone-200 bg-white p-3.5">
        <label htmlFor="formuesbygger-search" className="sr-only">
          Søk i formuesbyggere
        </label>
        <input
          id="formuesbygger-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Søk etter navn, artikkel, bransje eller type..."
          className={calculatorInputClassName}
        />

        <details className="mt-3">
          <summary className="cursor-pointer list-none text-sm font-medium text-stone-700 [&::-webkit-details-marker]:hidden">
            Filtrer
            {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""} ▾
          </summary>
          <div className="mt-3 space-y-3 border-t border-stone-100 pt-3">
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                Region
              </p>
              <div className="flex flex-wrap gap-1.5">
                <FilterChip
                  active={region === null}
                  onClick={() => setRegion(null)}
                >
                  Alle
                </FilterChip>
                {(Object.keys(REGION_LABELS) as FormuesbyggerRegion[]).map(
                  (key) => (
                    <FilterChip
                      key={key}
                      active={region === key}
                      onClick={() => setRegion(region === key ? null : key)}
                    >
                      {REGION_LABELS[key]}
                    </FilterChip>
                  ),
                )}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                Bransje
              </p>
              <div className="flex flex-wrap gap-1.5">
                <FilterChip
                  active={industry === null}
                  onClick={() => setIndustry(null)}
                >
                  Alle
                </FilterChip>
                {(Object.keys(INDUSTRY_LABELS) as FormuesbyggerIndustry[]).map(
                  (key) => (
                    <FilterChip
                      key={key}
                      active={industry === key}
                      onClick={() => setIndustry(industry === key ? null : key)}
                    >
                      {INDUSTRY_LABELS[key]}
                    </FilterChip>
                  ),
                )}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                Byggetype
              </p>
              <div className="flex flex-wrap gap-1.5">
                <FilterChip
                  active={buildType === null}
                  onClick={() => setBuildType(null)}
                >
                  Alle
                </FilterChip>
                {(
                  Object.keys(BUILD_TYPE_LABELS) as FormuesbyggerBuildType[]
                ).map((key) => (
                  <FilterChip
                    key={key}
                    active={buildType === key}
                    onClick={() =>
                      setBuildType(buildType === key ? null : key)
                    }
                  >
                    {BUILD_TYPE_LABELS[key]}
                  </FilterChip>
                ))}
              </div>
            </div>
          </div>
        </details>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone-600">
          {filtered.length}{" "}
          {filtered.length === 1 ? "formuesbygger" : "formuesbyggere"}
          {hasFilters ? " funnet" : " i oversikten"}
        </p>

        <div className="flex items-center gap-2">
          <label htmlFor="formuesbygger-sort" className="text-sm text-stone-600">
            Sorter
          </label>
          <select
            id="formuesbygger-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as FormuesbyggerSortOption)}
            className={`${calculatorInputClassName} w-auto min-w-[12rem] py-2 pr-8`}
          >
            {FORMUESBYGGER_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length > 0 || filteredStories.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStories.map((story) => (
            <Link
              key={story.id}
              href={story.href}
              className="group rounded-xl border border-stone-200 bg-white p-3.5 transition-colors hover:border-orange-300"
            >
              <div className="mb-2 flex flex-wrap gap-1.5">
                <Tag variant="accent">{REGION_LABELS[story.region]}</Tag>
                <Tag variant="muted">
                  {INDUSTRY_LABELS[story.industries[0] ?? "musikk"]}
                </Tag>
                <Tag>Artikkel</Tag>
              </div>
              <h2 className="text-base font-semibold text-stone-900 group-hover:text-orange-700">
                {story.title}
              </h2>
              <p className="mt-1 line-clamp-3 text-sm leading-snug text-stone-600">
                {story.description}
              </p>
            </Link>
          ))}
          {filtered.map((entry) => {
            const hasArticle = articleSlugSet.has(entry.slug);
            const card = (
              <>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  <Tag variant="accent">{REGION_LABELS[entry.region]}</Tag>
                  <Tag variant="muted">{INDUSTRY_LABELS[entry.industry]}</Tag>
                </div>
                <h2 className="text-base font-semibold text-stone-900 group-hover:text-orange-700">
                  {entry.name}
                </h2>
                <WealthEstimateCard profile={entry} compact />
              </>
            );

            if (!hasArticle) {
              return (
                <article
                  key={entry.id}
                  className="rounded-xl border border-stone-200 bg-white p-3.5"
                >
                  {card}
                </article>
              );
            }

            return (
              <Link
                key={entry.id}
                href={`/formuesbyggere/${entry.slug}`}
                className="group rounded-xl border border-stone-200 bg-white p-3.5 transition-colors hover:border-orange-300"
              >
                {card}
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 px-6 py-10 text-center">
          <p className="font-medium text-stone-900">
            Ingen formuesbyggere funnet
          </p>
          <p className="mt-2 text-sm text-stone-600">
            Prøv et annet søkeord eller fjern filter.
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setRegion(null);
                setIndustry(null);
                setBuildType(null);
              }}
              className="mt-4 text-sm font-semibold text-orange-600 hover:text-orange-700"
            >
              Nullstill filter
            </button>
          )}
        </div>
      )}
    </div>
  );
}
