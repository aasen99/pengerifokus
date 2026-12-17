export interface NavItem {
  href: string;
  label: string;
}

export const primaryNav: NavItem[] = [
  { href: "/guider", label: "Artikler" },
  { href: "/verktoy", label: "Verktøy" },
  { href: "/fordeler", label: "Bonus & Tilbud" },
  { href: "/formuesbyggere", label: "Formuesbyggere" },
];

export const secondaryNav: NavItem[] = [
  { href: "/ordbok", label: "Ordbok" },
  { href: "/om", label: "Om oss" },
  { href: "/om/metode", label: "Metode & kilder" },
];

export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/fordeler" && (pathname === "/tilbud" || pathname.startsWith("/tilbud/"))) {
    return true;
  }
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export const popularTools: NavItem[] = [
  { href: "/verktoy/okonomisk-rontgen", label: "Økonomisk røntgen" },
  { href: "/verktoy/gjeldsbremsen", label: "Gjeldsbremsen" },
  { href: "/verktoy/eie-leie-kalkulator", label: "Eie vs. leie" },
  { href: "/verktoy/prosentkalkulator", label: "Prosentkalkulator" },
  { href: "/verktoy/sifo-kalkulator", label: "SIFO-kalkulator" },
  { href: "/verktoy/bonuskalkulator", label: "Bonuskalkulator" },
  { href: "/verktoy/nedbetalingskalkulator", label: "Nedbetalingskalkulator" },
  { href: "/verktoy/bsu-kalkulator", label: "BSU-kalkulator" },
  { href: "/verktoy/sparekalkulator", label: "Sparekalkulator" },
];
