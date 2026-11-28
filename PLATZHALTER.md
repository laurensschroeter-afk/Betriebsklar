# Platzhalter – vor dem Livegang ersetzen

Alle Platzhalter stehen in eckigen Klammern `[ … ]` und sind so auch auf der Seite sichtbar.
Suchen: `grep -rn "\[" content/de.ts app/impressum app/datenschutz`

## Konfiguration (Umgebungsvariablen beim Hoster)

| Variable | Zweck |
|---|---|
| `NEXT_PUBLIC_FORM_ENDPOINT` | Formular-Endpoint, z. B. `https://formspree.io/f/abcdefg`. Ohne Wert zeigt das Formular „noch nicht eingerichtet“ plus Telefonnummer. |
| `NEXT_PUBLIC_SITE_URL` | Echte Domain, z. B. `https://www.betriebsklar.de` (Canonical, Sitemap, robots.txt, Open Graph, JSON-LD). Standard: `https://www.example.de`. |

## Inhalte – `content/de.ts`

| Stelle | Platzhalter | Hinweis |
|---|---|---|
| `site.company` | `[Firmenname]` | Footer, Impressum, Datenschutz, JSON-LD |
| `site.phone` / `site.phoneHref` | `[Telefonnummer]` / leer | `phoneHref` im Format `+4930123456` setzen, dann wird die Nummer klickbar |
| `site.email` | `[E-Mail-Adresse]` | Impressum, Datenschutz, JSON-LD |
| `site.street`, `site.zip`, `site.city` | `[Straße Hausnummer]`, `[PLZ]`, `[Ort]` | Impressum, Datenschutz, JSON-LD |
| `site.region` | `[Region / Einzugsgebiet]` | JSON-LD `areaServed` |
| `site.responseDays` | `[2]` | Erfolgsmeldung „Danke, wir melden uns innerhalb von … Werktagen.“ |
| `result.rows[].amount`, `result.total` | `[€ ____]` | Bleibt bewusst leer (Beispielkarte). Nur mit belegbaren Werten füllen. |
| `result.rows` | Beispielzeilen | Prozessschritte/Probleme/Maßnahmen sind Beispiele – fachlich prüfen |
| `audience.chips` | `SHK`, `Elektro`, `PV` | Gewerke-Schwerpunkt bestätigen |
| `contact.trades` | `SHK`, `Elektro`, `PV`, `Sonstiges` | passend zum Schwerpunkt |
| `pricing.price` | `[1.500 €]` | Einstiegspreis netto |
| `faq.items[1].a` | `[Details ergänzen]` | Datenverarbeitung konkret beschreiben (Anbieter, Speicherort, Löschfristen) |

## Rechtliches

- `app/impressum/page.tsx`: Rechtsform, Vertretungsberechtigte, Registergericht/-nummer, USt-ID, Verantwortlicher nach § 18 MStV, Verbraucherstreitbeilegung.
- `app/datenschutz/page.tsx`: Hosting-Anbieter, Formulardienst (inkl. Drittlandübermittlung), Telefon, KI-Interviews, Aufsichtsbehörde, Stand.
- Beide Seiten zeigen oben einen gestrichelten Platzhalter-Hinweis – nach der rechtlichen Prüfung in `components/LegalPage.tsx` entfernen.

## Bilder – `public/images/`

Aktuell ruhige dunkle Verläufe als Platzhalter. Durch echte Fotos ersetzen (gleicher Dateiname, Querformat, mind. 2560 px breit, JPG):

| Datei | Motiv | alt-Text in `content/de.ts` |
|---|---|---|
| `hero.jpg` | Handwerker auf der Baustelle | `hero.image.alt` |
| `buero.jpg` | Büro eines Handwerksbetriebs („Und danach?“) | `after.image.alt` |
| `baustelle.jpg` | Baustelle (Hintergrund Anfrage) | `contact.image.alt` |
| `og.jpg` | Vorschaubild für Social Media, 1200 × 630 px | – |

Nur Fotos mit geklärten Nutzungsrechten verwenden; Personen auf Fotos brauchen eine Einwilligung.

## Sonstiges

- `app/icon.svg`, `app/apple-icon.png`, `public/favicon.ico`: einfaches „B“-Monogramm, bei Bedarf ersetzen.
- Keine Kundenstimmen, Logos, Zahlen oder Siegel ergänzen, solange sie nicht belegt sind.
