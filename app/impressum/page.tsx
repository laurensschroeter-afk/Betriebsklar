import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/de";

export const metadata: Metadata = {
  title: `Impressum – ${site.name}`,
  description: `Impressum von ${site.name}.`,
  alternates: { canonical: "/impressum/" },
};

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {site.company}
        <br />
        [Rechtsform, z. B. GmbH / Einzelunternehmen]
        <br />
        {site.street}
        <br />
        {site.zip} {site.city}
      </p>

      <h3>Vertreten durch</h3>
      <p>[Vor- und Nachname der vertretungsberechtigten Person(en)]</p>

      <h2>Kontakt</h2>
      <p>
        Telefon: {site.phone}
        <br />
        E-Mail: {site.email}
      </p>

      <h2>Registereintrag</h2>
      <p>
        [Registergericht, z. B. Amtsgericht …]
        <br />
        [Registernummer, z. B. HRB …]
        <br />
        [Entfällt bei Einzelunternehmen ohne Handelsregistereintrag]
      </p>

      <h2>Umsatzsteuer-ID</h2>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: [DE …]</p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        [Vor- und Nachname]
        <br />
        [Anschrift]
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        [Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen. – Bitte prüfen und anpassen.]
      </p>
    </LegalPage>
  );
}
