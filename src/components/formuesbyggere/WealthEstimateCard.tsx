import Link from "next/link";
import { FORMUE_DISCLAIMER } from "@/data/formuesbyggere-labels";
import { formatWealthEstimate } from "@/lib/wealth-estimate";
import type { Formuesbygger } from "@/types/formuesbygger";

interface WealthEstimateCardProps {
  profile: Formuesbygger;
  compact?: boolean;
}

export function WealthEstimateCard({
  profile,
  compact = false,
}: WealthEstimateCardProps) {
  const { wealthEstimate } = profile;
  const formatted = formatWealthEstimate(wealthEstimate);
  const sourceLabel = wealthEstimate.source;

  if (compact) {
    return (
      <p className="mt-3 text-sm font-medium text-stone-800">{formatted}</p>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
        Omtrentlig formue
      </p>
      <p className="mt-1 text-xl font-bold tracking-tight text-stone-900">
        {formatted}
      </p>
      {sourceLabel && (
        <p className="mt-2 text-xs text-stone-500">
          Kilde:{" "}
          {wealthEstimate.sourceUrl ? (
            <a
              href={wealthEstimate.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-orange-700 hover:text-orange-800"
            >
              {sourceLabel}
            </a>
          ) : (
            sourceLabel
          )}
        </p>
      )}
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        {profile.wealthContext}
      </p>
      <p className="mt-3 text-xs leading-relaxed text-stone-500">
        {FORMUE_DISCLAIMER}{" "}<Link href="/om/metode" className="font-medium text-orange-600 hover:underline">Slik tolker vi formuestall.</Link>
      </p>
    </div>
  );
}
