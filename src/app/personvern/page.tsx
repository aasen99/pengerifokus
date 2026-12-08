import type { Metadata } from "next";
import Link from "next/link";
import { CookiePreferencesLink } from "@/components/layout/CookiePreferencesLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Personvern og informasjonskapsler",
  description: "Slik bruker Penger i Fokus informasjonskapsler, lokal lagring, analyse og annonser.",
  path: "/personvern",
});

export default function PersonvernPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <header className="border-b border-stone-200 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">Personvern og informasjonskapsler</h1>
        <p className="mt-2 text-sm text-stone-500">Oppdatert 8. desember 2026</p>
      </header>
      <section className="space-y-3 leading-relaxed text-stone-700">
        <h2 className="text-lg font-semibold text-stone-900">Hvem står bak?</h2>
        <p>Penger i Fokus er et uavhengig nettsted drevet av Benjamin. Les mer <Link className="underline" href="/om">om Penger i Fokus</Link>.</p>
        <p>Vi ønsker å gi tilgang til gratis økonomiverktøy og innhold med minst mulig innsamling av personopplysninger.</p>
      </section>
      <section className="space-y-3 leading-relaxed text-stone-700">
        <h2 className="text-lg font-semibold text-stone-900">Drift og lokale innstillinger</h2>
        <p>Nettstedet driftes via Vercel. Tekniske opplysninger som IP-adresse, tidspunkt og forespurt nettadresse kan behandles for å levere nettstedet, ivareta sikkerheten og feilsøke. Behandlingsgrunnlaget er vår berettigede interesse i sikker og stabil drift.</p>
        <p>Enkelte verktøy lagrer inntastinger og innstillinger lokalt i nettleseren. Lagring kan slettes via verktøyet eller nettleserens innstillinger. Delingslenker kan inneholde beregningsverdier i nettadressen; ikke del lenker som inneholder opplysninger du vil holde private.</p>
      </section>
      <section className="space-y-3 leading-relaxed text-stone-700">
        <h2 className="text-lg font-semibold text-stone-900">Valgfri statistikk</h2>
        <p>Google Analytics brukes til å forstå besøk, sidevisninger og bruk av nettstedet dersom du godtar analyse. Google kan behandle blant annet nettleser- og enhetsinformasjon, informasjonskapsler og brukshendelser. Behandlingsgrunnlaget er samtykke. Du kan avslå eller endre valget via <CookiePreferencesLink />.</p>
      </section>
      <section className="space-y-3 leading-relaxed text-stone-700">
        <h2 className="text-lg font-semibold text-stone-900">Annonser</h2>
        <p>På enkelte sider kan Google AdSense vise tydelig merkede annonser. Google og annonsepartnere kan behandle enhetsinformasjon, identifikatorer, informasjonskapsler og opplysninger om annonsevisninger for levering, måling, sikkerhet og eventuell personalisering. Samtykke innhentes der det kreves. Andre formål kan ha et annet gyldig behandlingsgrunnlag som opplyses i Googles samtykkemelding.</p>
        <p>Du kan endre eller trekke tilbake annonsevalg via Googles personvern- og informasjonskapsellenke på sider med annonser. Valg for nettstedets statistikk håndteres separat.</p>
        <p>Les mer om <a className="underline" href="https://policies.google.com/technologies/partner-sites?hl=no">hvordan Google bruker data fra nettsteder som benytter Googles tjenester</a> og <a className="underline" href="https://policies.google.com/privacy?hl=no">Googles personvernregler</a>.</p>
      </section>
      <section className="space-y-3 leading-relaxed text-stone-700">
        <h2 className="text-lg font-semibold text-stone-900">Mottakere og lagring</h2>
        <p>Driftsleverandøren og, avhengig av samtykke og funksjoner, Google og annonsepartnere kan motta opplysninger. Opplysninger kan behandles utenfor EØS etter leverandørenes gjeldende overføringsmekanismer. Lagringstider varierer etter formål, tjeneste og nettleserinnstillinger. Lokal lagring beholdes til den slettes eller overskrives.</p>
      </section>
      <section className="space-y-3 leading-relaxed text-stone-700">
        <h2 className="text-lg font-semibold text-stone-900">Dine rettigheter</h2>
        <p>Du kan ha rett til innsyn, retting, sletting, begrensning, dataportabilitet og å protestere mot behandling. Samtykke kan trekkes tilbake uten at tidligere lovlig behandling påvirkes. Du kan også klage til <a className="underline" href="https://www.datatilsynet.no/">Datatilsynet</a>.</p>
      </section>
    </article>
  );
}
