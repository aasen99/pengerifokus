import { ordbok } from "../data/ordbok";
import { getOrdbokArticle } from "../data/ordbok-articles";

export interface OrdbokTopic {
  slug: string;
  title: string;
  description: string;
  intro: string;
  slugs: readonly string[];
  links: { href: string; label: string }[];
}

export const ordbokTopics: readonly OrdbokTopic[] = [
  {
    slug: "bolig-og-lan",
    title: "Bolig og lån",
    description: "Forstå boliglån, egenkapital, lånebetalinger og kostnadene ved å eie eller leie bolig.",
    intro: "Totalprisen på en bolig er ikke nødvendigvis det du betaler til selger. Egenkapital, fellesgjeld og omkostninger påvirker finansieringen. Når du har lånt penger, må du skille mellom renter, som er en kostnad, og avdrag, som reduserer gjelden. Begrepene nedenfor hjelper deg å lese en salgsoppgave og forstå låneavtalen.",
    slugs: ["egenkapital", "egenfinansieringsgrad", "bsu", "boliglan", "gjeldsgrad", "dokumentavgift", "fellesgjeld", "felleskostnader", "depositum", "annuitetslan", "serielan", "terminbelop", "avdrag", "restgjeld"],
    links: [{ href: "/emner/bolig", label: "Boligøkonomi" }, { href: "/verktoy/hvor-mye-kan-jeg-lane-kalkulator", label: "Hvor mye kan jeg låne?" }, { href: "/verktoy/eie-leie-kalkulator", label: "Eie eller leie?" }],
  },
  {
    slug: "sparing-og-investering",
    title: "Sparing og investering",
    description: "Begrepene du møter når du sparer i bank, fond og aksjer, fra avkastning til portefølje.",
    intro: "Når du sammenligner spareformer, er det nyttig å skille mellom forventet avkastning, risiko og hvor lett pengene kan tas ut. Avkastning kan være positiv eller negativ, og kostnader reduserer det du sitter igjen med. En konto er heller ikke det samme som selve investeringen: en aksjesparekonto kan for eksempel inneholde ulike fond og aksjer.",
    slugs: ["bufferkonto", "rentes-rente", "regel-72", "avkastning", "aksje", "aksjefond", "indeksfond", "etf", "rentefond", "portefolje", "utbytte", "ask", "ips"],
    links: [{ href: "/verktoy/sparekalkulator", label: "Sparekalkulator" }, { href: "/guider/kom-i-gang-med-fond", label: "Guide til fond" }, { href: "/verktoy/regel-72", label: "Regel 72-kalkulator" }],
  },
  {
    slug: "skatt-og-inntekt",
    title: "Skatt og inntekt",
    description: "Se forskjellen på inntekt, disponibel inntekt, lønnsvekst, royalties og skattefradrag.",
    intro: "Inntekt er det du mottar i en periode, mens disponibel inntekt er det du kan bruke etter skatt. Et fradrag i skattegrunnlaget er ikke nødvendigvis det samme som et like stort beløp tilbake i skatt. Noen inntekter kommer dessuten uregelmessig, for eksempel honorar eller royalties. Regler og satser kan endres, så bruk gjeldende opplysninger fra Skatteetaten når du regner på egen skatt.",
    slugs: ["inntekt", "disponibel-inntekt", "lonnsvekst", "royalties", "skattefradrag", "rentefradrag"],
    links: [{ href: "/verktoy/feriepenge-kalkulator", label: "Feriepengekalkulator" }, { href: "/verktoy/bsu-kalkulator", label: "BSU-kalkulator" }, { href: "https://www.skatteetaten.no/", label: "Skatteetaten – gjeldende regler" }],
  },
  {
    slug: "bank-og-kredittkort",
    title: "Bank og kredittkort",
    description: "Lær hva renter, kredittsjekk, refinansiering og ulike nedbetalingsmetoder betyr.",
    intro: "Kostnaden ved kreditt avhenger av beløpet, renten, gebyrene og hvor lenge gjelden står ubetalt. Rentesatsen på forsiden av en låneavtale er ikke alltid et godt mål på totalkostnaden. Her finner du også begrepene som brukes når du sammenligner lån eller planlegger nedbetaling av flere lån.",
    slugs: ["nominell-rente", "effektiv-rente", "kredittsjekk", "betalingsanmerkning", "forbruksgjeld", "refinansiering", "lavinemetode", "snoballmetode"],
    links: [{ href: "/verktoy/rentekalkulator", label: "Rentekalkulator" }, { href: "/verktoy/nedbetalingskalkulator", label: "Sammenlign nedbetalingsmetoder" }, { href: "/guider/betal-ned-dyr-gjeld", label: "Guide til gjeld" }],
  },
  {
    slug: "formue-og-okonomi",
    title: "Formue og økonomi",
    description: "Forstå budsjett, nettoformue, kontantstrøm, kjøpekraft, inflasjon og prosentregning.",
    intro: "Et budsjett beskriver hva du planlegger å bruke, kontantstrøm viser pengene som faktisk kommer inn og går ut, og nettoformue er et øyeblikksbilde av eiendeler minus gjeld. De tre målene svarer på forskjellige spørsmål. Når priser og lønn endres, hjelper prosentregning og realrente deg å sammenligne verdier over tid.",
    slugs: ["budsjett", "fast-kostnad", "kontantstrom", "likviditet", "nettoformue", "alternativkostnad", "inflasjon", "kjopekraft", "realrente", "prosent", "prosentokning", "prosentnedgang"],
    links: [{ href: "/verktoy/luksusfelle-tavle", label: "Lag et budsjett" }, { href: "/verktoy/prosentkalkulator", label: "Prosentkalkulator" }, { href: "/formuesbyggere", label: "Formuesbyggere" }],
  },
  {
    slug: "bonus-og-medlemsfordeler",
    title: "Bonus og medlemsfordeler",
    description: "Forskjellen på cashback, bonuspoeng, kjøpeutbytte og poengvalutaen Spenn.",
    intro: "Utbetaling i kroner og opptjening av bonuspoeng er to ulike former for medlemsfordeler. Kontantrabatter kan sammenlignes direkte i kroner, mens poeng må verdsettes ut fra hvordan de faktisk brukes. Sjekk også om opptjeningen er begrenset til bestemte varer, betalingsmetoder eller kampanjeperioder. En rabatt på en dyrere vare kan fortsatt gi en høyere totalpris.",
    slugs: ["cashback", "bonuspoeng", "kjopeutbytte", "spenn"],
    links: [{ href: "/tilbud", label: "Finn medlemsfordeler" }, { href: "/verktoy/bonuskalkulator", label: "Bonuskalkulator" }, { href: "/fordeler", label: "Fordelsprogrammer" }],
  },
];

// Bevar selvstendige fagartikler og sider med påvist trafikk eller en
// plassering på første resultatside (Search Console 14.09–14.12.2026).
const protectedSlugs = new Set(["disponibel-inntekt", "snoballmetode"]);

export function getOrdbokTopicForTerm(slug: string): OrdbokTopic | undefined {
  return ordbokTopics.find((topic) => topic.slugs.includes(slug));
}

export function keepsOrdbokTermPage(slug: string): boolean {
  return !!getOrdbokArticle(slug) || protectedSlugs.has(slug) || !getOrdbokTopicForTerm(slug);
}

export function getOrdbokHref(slug: string): string {
  const topic = getOrdbokTopicForTerm(slug);
  return topic && !keepsOrdbokTermPage(slug)
    ? `/ordbok/${topic.slug}#${slug}`
    : `/ordbok/${slug}`;
}

export function getOrdbokTopicEntries(topic: OrdbokTopic) {
  return topic.slugs.flatMap((slug) =>
    ordbok.filter((entry) => entry.slug === slug && entry.status === "published"),
  );
}

export const ordbokRedirects = ordbok
  .filter((entry) => entry.status === "published" && !keepsOrdbokTermPage(entry.slug))
  .map((entry) => ({
    source: `/ordbok/${entry.slug}`,
    destination: getOrdbokHref(entry.slug),
    permanent: true as const,
  }));
