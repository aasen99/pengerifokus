import Link from "next/link";
import { getSifoGuideExampleTotals, formatSifoGuideKr } from "@/data/guide-articles/sifo-guide-examples";
import { SIFO_REPORT_YEAR, SIFO_SOURCE_URL } from "@/lib/calculators/sifo";

export const sifoKalkulatorFaq = [
  {
    question: "Er SIFO-budsjettet et anbefalt minimumsbudsjett?",
    answer: "Nei. Referansebudsjettet viser et forsvarlig forbruksnivå basert på bestemte varer og tjenester. Det er verken et statistisk gjennomsnitt av det folk bruker eller et komplett budsjett for alle.",
  },
  {
    question: "Er husleie, strøm og boliglån inkludert?",
    answer: "Nei. Legg til de faktiske boutgiftene, strømmen og gjeldsbetalingene dine. Ferie og kostbare fritidsinteresser er heller ikke med i referansebudsjettet.",
  },
  {
    question: "Kan jeg bruke SIFO som grunnlag for en lånesøknad?",
    answer: "Du kan bruke det som et utgangspunkt for forbruksutgifter. Banken gjør en egen vurdering av inntekt, gjeld, betjeningsevne og andre relevante utgifter. Kalkulatoren gir ikke et svar på hvor mye du kan låne.",
  },
  {
    question: "Hvorfor er det forskjell på to husholdninger med like mange personer?",
    answer: "Referansebeløpene varierer blant annet med alderen på personene og hvilke tillegg som er valgt. Enkelte husholdningsutgifter deles mellom personene, mens individutgifter beregnes per person.",
  },
];

export function SifoKalkulatorSeoContent() {
  const { enslig, par } = getSifoGuideExampleTotals();
  return (
    <div className="mt-10 max-w-3xl space-y-8 leading-relaxed text-stone-600">
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">Hva viser SIFO-kalkulatoren?</h2>
        <p className="mt-3">Kalkulatoren bygger på referansebudsjettet for {SIFO_REPORT_YEAR} fra Forbruksforskningsinstituttet SIFO ved OsloMet. Budsjettet er beregnet for husholdninger over tid, slik at også enkelte innkjøp som skjer sjeldnere, for eksempel klær og varige husholdningsartikler, kan fordeles som månedlige beløp.</p>
        <p className="mt-3">Regnestykket skiller mellom individuelle utgifter og felles utgifter. Førstnevnte knyttes til personene du velger; sistnevnte avhenger av hvor mange som bor i husholdningen. Valgte tillegg som bil, barnehage og AKS påvirker totalsummen. Eksempelpriser for transport og kommunale tjenester kan være annerledes der du bor.</p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">Sammenlign to husholdninger</h2>
        <p className="mt-3">Med kalkulatorens datasett koster referanseforbruket for én kvinne på 25–50 år {formatSifoGuideKr(enslig)} kr per måned. En husholdning med en kvinne og en mann i samme aldersgruppe gir {formatSifoGuideKr(par)} kr per måned. Begge eksemplene er uten bil, barnehage og AKS.</p>
        <p className="mt-3">Bytt til sammenligningsmodus dersom du vil undersøke en endring i husholdningen. Se på forskjellen i både månedsbeløp, årsbeløp og enkeltposter. Eksemplet teller ikke med bolig eller strøm, så det viser ikke hvor mye to personer totalt kan spare på å flytte sammen.</p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">Fra referansebudsjett til eget budsjett</h2>
        <p className="mt-3">SIFOs tall er et sammenligningsgrunnlag, ikke et krav om å bruke det angitte beløpet. Legg først til utgiftene som mangler, som husleie, strøm, renter, avdrag og eventuelle ferieutgifter. Sammenlign deretter resultatet med egne utgifter. Et høyere eller lavere beløp på én post kan skyldes lokale priser, ulike behov eller andre prioriteringer.</p>
        <p className="mt-3">Bankenes beregning av låneevne er en egen vurdering. Les <a href="https://www.finanstilsynet.no/publikasjoner-og-analyser/boliglansundersokelser/2025/boliglansundersokelsen-2025/informasjon-om-utlansforskriften/" target="_blank" rel="noopener noreferrer" className="font-medium text-orange-600 hover:underline">Finanstilsynets informasjon om utlånsforskriften</a> for mer om dette, eller prøv vår <Link href="/verktoy/hvor-mye-kan-jeg-lane-kalkulator" className="font-medium text-orange-600 hover:underline">kalkulator for låneevne</Link> for å utforske egne forutsetninger.</p>
      </section>
      <section id="ofte-stilte-sporsmal">
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">Ofte stilte spørsmål om SIFO</h2>
        <dl className="mt-4 space-y-4">
          {sifoKalkulatorFaq.map((item) => (
            <div key={item.question}>
              <dt className="font-medium text-stone-900">{item.question}</dt>
              <dd className="mt-1.5 text-sm">{item.answer}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm text-stone-500">Kilde: <a href={SIFO_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-orange-600 hover:underline">OsloMet – SIFOs referansebudsjett</a>. Dataåret er {SIFO_REPORT_YEAR}.</p>
      </section>
    </div>
  );
}
