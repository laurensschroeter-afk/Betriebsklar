import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/de";

export const metadata: Metadata = {
  title: `Datenschutz – ${site.name}`,
  description: `Datenschutzerklärung von ${site.name}.`,
  alternates: { canonical: "/datenschutz/" },
};

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <h2>1. Verantwortlicher</h2>
      <p>
        {site.company}, {site.street}, {site.zip} {site.city}
        <br />
        Telefon: {site.phone} · E-Mail: {site.email}
      </p>
      <p>[Ggf. Datenschutzbeauftragte/r mit Kontaktdaten]</p>

      <h2>2. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei [Hosting-Anbieter, z. B. Vercel Inc. / Netlify Inc.] gehostet. Beim Aufruf
        werden technisch notwendige Daten (z. B. IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser)
        in Server-Logfiles verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (sicherer und
        stabiler Betrieb). [Speicherdauer, Sitz des Anbieters, Drittlandübermittlung und
        Auftragsverarbeitungsvertrag ergänzen.]
      </p>

      <h2>3. Keine Cookies, kein Tracking</h2>
      <p>
        Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Werkzeuge. Schriften
        werden lokal vom eigenen Server geladen; es werden beim Seitenaufruf keine Daten an Dritte
        übertragen.
      </p>

      <h2>4. Kontaktformular</h2>
      <p>
        Wenn Sie uns über das Formular eine Anfrage senden, verarbeiten wir Ihre Angaben (Name, Betrieb,
        Gewerk, Anzahl Mitarbeitende, Telefon, E-Mail, Rückrufzeit, Nachricht), um Ihre Anfrage zu
        bearbeiten und Sie zurückzurufen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche
        Maßnahmen) sowie Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO.
      </p>
      <p>
        Die Übermittlung erfolgt über den Formulardienst [Anbieter, z. B. Formspree Inc., USA]. [Angaben zu
        Auftragsverarbeitung, Drittlandübermittlung (z. B. EU-US Data Privacy Framework /
        Standardvertragsklauseln) und Speicherdauer ergänzen.]
      </p>

      <h2>5. Telefonische Kontaktaufnahme</h2>
      <p>[Beschreibung der Verarbeitung bei Anrufen ergänzen.]</p>

      <h2>6. Prozessaufnahme und KI-gestützte Interviews</h2>
      <p>
        Die Interviews im Rahmen einer beauftragten Prozessaufnahme finden nur mit Einwilligung der
        Beteiligten statt und werden auf Basis eines Auftragsverarbeitungsvertrags verarbeitet.
        [Eingesetzte Dienste, Verarbeitung in der EU, Speicherdauer und Löschkonzept ergänzen.]
      </p>

      <h2>7. Ihre Rechte</h2>
      <ul>
        <li>Auskunft (Art. 15 DSGVO)</li>
        <li>Berichtigung (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerspruch (Art. 21 DSGVO)</li>
        <li>Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
        <li>Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO), z. B. [zuständige Landesbehörde]</li>
      </ul>

      <p>Stand: [Monat Jahr]</p>
    </LegalPage>
  );
}
