import Link from "next/link";
import { CookiePreferencesLink } from "@/components/layout/CookiePreferencesLink";


function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-stone-800">{title}</p>
      <ul className="mt-3 flex flex-col gap-1.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-stone-600 hover:text-orange-600"
      >
        {label}
      </Link>
    </li>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-7">
          <p className="font-semibold text-stone-900">Penger i Fokus</p>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
            Forstå, spare og bruke penger smartere.
          </p>
        </div>

        <nav className="grid gap-8 sm:grid-cols-3" aria-label="Bunnmeny">
          <FooterColumn title="Innhold">
            <FooterLink href="/guider" label="Artikler" />
            <FooterLink href="/fordeler" label="Bonus & Tilbud" />
            <FooterLink href="/tilbud" label="Tilbudsoversikt" />
            <FooterLink href="/formuesbyggere" label="Formuesbyggere" />
            <FooterLink href="/emner" label="Emner" />
          </FooterColumn>

          <FooterColumn title="Verktøy & Oppslag">
            <FooterLink href="/verktoy" label="Alle verktøy" />
            <FooterLink href="/verktoy/sifo-kalkulator" label="SIFO-kalkulator" />
            <FooterLink href="/verktoy/prosentkalkulator" label="Prosentkalkulator" />
            <FooterLink href="/verktoy/okonomisk-rontgen" label="Økonomisk røntgen" />
            <FooterLink href="/verktoy/gjeldsbremsen" label="Gjeldsbremsen" />
            <FooterLink href="/ordbok" label="Ordbok" />
          </FooterColumn>

          <FooterColumn title="Om Penger i Fokus">
            <FooterLink href="/om" label="Om oss" />
            <FooterLink href="/om/metode" label="Metode & kilder" />
            <FooterLink href="/personvern" label="Personvern" />
            <li className="text-sm"><CookiePreferencesLink /></li>
          </FooterColumn>
        </nav>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-stone-200 pt-6 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} Penger i Fokus. Informasjonen er
            veiledende og erstatter ikke individuell rådgivning.
          </p>
        </div>
      </div>
    </footer>
  );
}
