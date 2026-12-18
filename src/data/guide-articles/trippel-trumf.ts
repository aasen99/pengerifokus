import type { GuideArticleContent } from "@/types/guide-article";
import {
  TRIPPEL_TRUMF_CHECKED_AT,
  buildTrippelTrumfTableRows,
  trippelTrumfDates2026,
} from "@/data/trippel-trumf-dates";

function formatCheckedAt(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const months = [
    "januar",
    "februar",
    "mars",
    "april",
    "mai",
    "juni",
    "juli",
    "august",
    "september",
    "oktober",
    "november",
    "desember",
  ];
  return `${day}. ${months[month - 1]} ${year}`;
}

const checkedLabel = formatCheckedAt(TRIPPEL_TRUMF_CHECKED_AT);

export const trippelTrumf: Omit<GuideArticleContent, "readTimeMinutes"> = {
  slug: "trippel-trumf",
  seoTitle: "Trippel-Trumf 2026: datoer, bonus og tips",
  intro:
    "Trippel-Trumf er utvalgte torsdager der Trumf-medlemmer får 3 % Trumf-bonus på dagligvarer i stedet for 1 %. Her får du oversikt over gjennomførte datoer i 2026, hva bonusen faktisk er, og hva du bør sjekke før du handler.",
  shortAnswer: "Den siste Trippel-Trumf-dagen i 2026 var torsdag 17. desember. Lurer du på når neste bonusdag kommer? Se [mulige Trippel-Trumf-datoer for 2027](/guider/trippel-trumf-2027).",
  sections: [
    {
      heading: "Alle Trippel-Trumf-datoer i 2026",
      paragraphs: [
        "I 2026 var det 14 Trippel-Trumf-torsdager. Mars, mai og desember hadde to hver, mens juli var uten kampanje.",
      ],
      table: {
        caption: `Trippel-Trumf 2026 (kontrollert ${checkedLabel})`,
        rows: buildTrippelTrumfTableRows(trippelTrumfDates2026),
      },
    },
    {
      heading: "Hva er Trippel-Trumf?",
      paragraphs: [
        "Trippel-Trumf er en kampanje fra Trumf der medlemmer får 3 % Trumf-bonus: 1 % grunnbonus pluss 2 % ekstra Trippel-Trumf-bonus. Bonusen er Trumf-kroner, ikke direkte avslag i kassen.",
        "Les mer om programmet i oversikten over [Trumf og Trumf-bonus](/fordeler/trumf).",
      ],
      bullets: [
        "3 % med vanlig registrering (Trumf-kort, registrert bankkort eller app)",
        "4 % hvis du betaler med Trumf Pay på kvalifiserende kjeder",
        "Opptil 5 % hvis du kombinerer Trumf Kredittkort og Trumf Pay, etter Trumfs egne satser",
      ],
      tip: "Kredittkort lønner seg bare hvis du betaler hele fakturaen. Ellers kan renten spise opp bonusen. Se også [kredittkort eller debetkort](/guider/kredittkort-eller-debetkort).",
    },
    {
      heading: "Hvilke butikker gjelder?",
      paragraphs: [
        "På Trippel-Trumf-torsdag gjelder 3 % normalt hos dagligvarekjedene knyttet til Trumf. Trumf har også nevnt Trippel-Trumf i butikk hos Mester Grønn og Norli, med egne unntak.",
      ],
      bullets: [
        "KIWI, MENY, SPAR, Joker",
        "Jacob's, CC Mat, Lerøy Mat, Nærbutikken og Gigaboks",
        "Mester Grønn og Norli i butikk, med unntak Trumf oppgir for enkelte Norli-butikker og varetyper",
      ],
      tip: "Pant, spill, gavekort og post i butikk gir normalt ikke Trumf-bonus. Sjekk alltid unntakene på Trumfs kampanjeside for den aktuelle dagen.",
    },
    {
      heading: "Slik får du mest ut av dagen",
      bullets: [
        "Planlegg storhandelen til den bekreftede torsdagen, ikke til en forventet dato",
        "Aktiver Trumf Pay hvis du vil ha den ekstra prosenten",
        "Sjekk kjedespesifikke tillegg, som KIWI PLUSS på frukt og grønt",
        "Ikke kjøp mer enn du trenger bare for å «ta ut» bonusen",
        "Følg Trumf-appen, e-post eller [trumf.no/trippel-trumf](https://www.trumf.no/trippel-trumf) for bekreftelse",
      ],
    },
  ],
  faq: [
    {
      question: "Når er neste Trippel-Trumf?",
      answer: "Følg med i Trumf-appen eller på trumf.no for bekreftelse av første dato i 2027.",
    },
    {
      question: "Er datoene offisielle?",
      answer:
        "Datoer merket «bekreftet» er annonsert av en kampanjearrangør. Gjennomførte datoer er passert. Kommende datoer merket «forventet» bygger på historisk ukemønster. Trumf publiserer ikke en offisiell årsplan på forhånd.",
    },
    {
      question: "Er det Trippel-Trumf i juli?",
      answer:
        "Normalt nei. Juli har vanligvis ikke Trippel-Trumf. Unntak har vært svært sjeldne.",
    },
    {
      question: "Får jeg 3 %, 4 % eller 5 %?",
      answer:
        "Standard på Trippel-Trumf er 3 %. Med Trumf Pay oppgir Trumf 4 % hos kvalifiserende kjeder. Med Trumf Kredittkort og Trumf Pay kan det bli opptil 5 %, etter gjeldende kortvilkår.",
    },
    {
      question: "Gjelder Trippel-Trumf på Trumf Netthandel?",
      answer:
        "Trippel-Trumf er en butikkampanje for utvalgte torsdager. Netthandel via Trumf Netthandel har egne bonussatser per butikk. Se [Trumf-tilbudene](/tilbud?program=trumf) for netthandelsbonus.",
    },
  ],
  sources: [
    { label: "SPAR: Kundeavis uke 51–52 (17. desember)", url: "https://spar.no/filer/292bd27da57e959d36abae81a10e16bd90d24d6c" },
    { label: "KIWI: Kundeavis uke 49 (3. desember)", url: "https://kiwi.no/filer/f83b0b51469f29c5b2d9d8c42068ef89093392a2" },
    { label: "SPAR: Kundeavis uke 49 (3. desember)", url: "https://spar.no/filer/be8504e969052fb169e82c7cc351d9dcfe2e56b9" },
    { label: "Kredittkort360: historiske Trippel-Trumf-datoer", url: "https://kredittkort360.com/guide/trippeltrumf/" },
    {
      label: "Trumf: Trippel-Trumf-torsdag",
      url: "https://www.trumf.no/trippel-trumf",
    },
    {
      label: "Trumf Pay",
      url: "https://www.trumf.no/trumf-pay",
    },
    {
      label: "Trumf Kredittkort, fordeler",
      url: "https://www.trumf.no/trumf-kredittkort/fordeler-med-trumf-kredittkort",
    },
  ],
  conclusion:
    "Trippel-Trumf lønner seg mest når du uansett skal handle stort. Bruk forventede datoer til planlegging, og bekreftede datoer til selve handleturen.",
  relatedLinks: [
    { label: "Trumf og Trumf-bonus", href: "/fordeler/trumf" },
    { label: "Trumf-tilbud vi har samlet", href: "/tilbud?program=trumf" },
    { label: "Velg riktig kredittkort", href: "/guider/velg-riktig-kredittkort" },
    { label: "Drivstoffpriser", href: "/guider/drivstoffpriser" },
    { label: "Emne: bonus og fordeler", href: "/emner/bonus-og-fordeler" },
  ],
};
