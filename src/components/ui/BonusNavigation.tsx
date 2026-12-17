import Link from "next/link";

const items = [
  { key: "fordeler", href: "/fordeler", label: "Fordelsprogrammer" },
  { key: "tilbud", href: "/tilbud", label: "Tilbud & cashback" },
] as const;

export function BonusNavigation({ active }: { active: "fordeler" | "tilbud" }) {
  return (
    <nav className="mb-5 flex flex-wrap gap-2" aria-label="Bonus og tilbud">
      {items.map(item => (
        <Link
          key={item.key}
          href={item.href}
          aria-current={active === item.key ? "page" : undefined}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
            active === item.key
              ? "border-stone-800 bg-stone-800 text-white"
              : "border-stone-200 bg-white text-stone-600 hover:border-orange-300 hover:text-stone-900"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
