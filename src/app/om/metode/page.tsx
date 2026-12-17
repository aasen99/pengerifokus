import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { getBreadcrumbJsonLd } from "@/lib/structured-data";

const path = "/om/metode";
const title = "Slik jobber vi med kilder og formuestall";
const description = "Penger i Fokus forklarer hvordan kilder prioriteres, hvordan formuestall skal tolkes, og hvilke begrensninger som gjelder for profiler og kalkulatorer.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path,
});

export default function MethodPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={getBreadcrumbJsonLd([
        { name: "Start", path: "/" },
        { name: "Om Penger i Fokus", path: "/om" },
        { name: "Kilder og metode", path },
      ])} />
      <Link href="/om" className="text-sm font-medium text-orange-600 hover:text-orange-700">← Om Penger i Fokus</Link>
      <header className="mt-3 border-b border-stone-200 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">{title}</h1>
        <p className="mt-3 leading-relaxed text-stone-600">
          Formuesbyggerne viser hvordan verdier er skapt og hvor de er plassert. Det er viktig å kunne skille opplysninger som kan dokumenteres, anslag fra andre kilder og våre egne forklaringer. Denne siden beskriver metoden bak oversikten.
        </p>
        <p className="mt-2 text-sm text-stone-500">Oppdatert <time dateTime="2026-12-18">18. desember 2026</time></p>
      </header>

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="text-lg font-semibold text-stone-900">Slik prioriterer vi kilder</h2>
          <p className="mt-3 leading-relaxed text-stone-600">Kildene i formuesbyggerartiklene sorteres etter type. Der det er mulig, går vi til dokumentasjonen bak opplysningene i stedet for å basere oss på en omtale.</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-stone-600">
            <li><strong>Primærkilder:</strong> årsrapporter, selskapsregistre, regnskaper og offentlige dokumenter, for eksempel fra Brønnøysundregistrene eller SEC.</li>
            <li><strong>Selskapsmeldinger:</strong> børsmeldinger, oppkjøpsmeldinger og andre opplysninger fra selskapene.</li>
            <li><strong>Medier og formueslister:</strong> blant annet Kapital, Forbes, Reuters, DN og E24, særlig for markedsestimater og historisk kontekst.</li>
            <li><strong>Intervjuer:</strong> brukes til å belyse personens erfaringer og uttalelser. Et intervju er ikke i seg selv dokumentasjon på et bestemt formuestall.</li>
          </ol>
          <p className="mt-3 leading-relaxed text-stone-600">Wikipedia og formueblogger kan hjelpe oss med å finne spor, men er ikke hovedkilder til formuestall. Den enkelte artikkelen viser kildene den bygger på, og datoen for siste kontroll.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-stone-900">Hva betyr formuestallet?</h2>
          <p className="mt-3 leading-relaxed text-stone-600">Det oppgitte beløpet må tolkes sammen med kilden, året og forklaringen på profilen. Norske markedsanslag bygger ofte på Kapital 400. Internasjonale anslag kan bygge på Forbes. Der slike anslag ikke er tilgjengelige, viser enkelte profiler dokumenterte regnskapstall eller skattemessige opplysninger.</p>
          <dl className="mt-4 space-y-4">
            <div><dt className="font-semibold text-stone-900">Markedsbasert anslag</dt><dd className="mt-1 text-stone-600">En vurdering av verdier og gjeld som kan endres med aksjekurser, eiendomspriser og andre forhold. Det er ikke nødvendigvis penger på konto.</dd></div>
            <div><dt className="font-semibold text-stone-900">Skattemessig formue</dt><dd className="mt-1 text-stone-600">En formuesverdi beregnet etter skattereglene. Den er ikke direkte sammenlignbar med et markedsanslag.</dd></div>
            <div><dt className="font-semibold text-stone-900">Bokført egenkapital</dt><dd className="mt-1 text-stone-600">Selskapets regnskapsførte eiendeler minus gjeld. Det er verken automatisk selskapets markedsverdi eller eierens personlige nettoformue.</dd></div>
          </dl>
          <p className="mt-4 leading-relaxed text-stone-600">Eksempel: Et selskap med eiendeler på 20 millioner kroner og gjeld på 8 millioner har 12 millioner kroner i bokført egenkapital. En eierandel på 50 % tilsvarer 6 millioner av denne egenkapitalen, men forteller ikke hva eierandelen kunne vært solgt for eller hva eieren skylder privat.</p>
          <p className="mt-3 leading-relaxed text-stone-600">Beløp i kroner og dollar vises med oppgitt valuta. Rangering på tvers av valuta er omtrentlig og bruker en fast omregningskurs for sortering, ikke en løpende markedskurs. For et intervall bruker sorteringen den øvre verdien. Rangeringen er derfor ikke en presis, oppdatert rikmannsliste.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-stone-900">Kalkulatorer og redaksjonelt innhold</h2>
          <p className="mt-3 leading-relaxed text-stone-600">Kalkulatorene bygger på egne inndata, matematiske modeller og oppgitte forutsetninger. Når satser eller beregningsgrunnlag kommer fra en ekstern kilde, skal kilden være synlig. Illustrative scenarioer er ikke prognoser for hva som faktisk vil skje.</p>
          <p className="mt-3 leading-relaxed text-stone-600">Vi skiller så langt det lar seg gjøre mellom dokumenterte opplysninger, eksempler og vurderinger. Vilkår, renter, formuestall og priser kan endres etter en kontroll. Bruk derfor alltid de opprinnelige kildene for beslutninger som krever ferske tall. Innholdet erstatter ikke individuell økonomisk rådgivning.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-stone-900">Mer om kildene</h2>
          <ul className="mt-3 space-y-2 text-sm font-medium text-orange-600">
            <li><a href="https://www.brreg.no/" target="_blank" rel="noopener noreferrer" className="hover:underline">Brønnøysundregistrene</a></li>
            <li><a href="https://www.sec.gov/" target="_blank" rel="noopener noreferrer" className="hover:underline">SEC</a></li>
            <li><a href="https://www.finansavisen.no/kapital-index/norges-400-rikeste" target="_blank" rel="noopener noreferrer" className="hover:underline">Kapital 400</a></li>
            <li><a href="https://www.forbes.com/billionaires/" target="_blank" rel="noopener noreferrer" className="hover:underline">Forbes Billionaires List</a></li>
            <li><a href="https://www.skatteetaten.no/" target="_blank" rel="noopener noreferrer" className="hover:underline">Skatteetaten</a></li>
          </ul>
        </section>
        <nav aria-label="Les videre" className="flex flex-wrap gap-4 border-t border-stone-200 pt-6 text-sm font-medium text-orange-600">
          <Link href="/formuesbyggere" className="hover:underline">Formuesbyggerne</Link>
          <Link href="/om" className="hover:underline">Hvem står bak?</Link>
          <Link href="/verktoy" className="hover:underline">Kalkulatorer</Link>
        </nav>
      </div>
    </article>
  );
}
