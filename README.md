# Betriebsklar – Landingpage

Einseitige, deutschsprachige Landingpage für **Betriebsklar** (KI-gestützte Prozessaufnahme für Handwerksbetriebe).
Einziges Ziel: Anfragen für eine Prozessaufnahme.

- Next.js 16 (App Router), TypeScript, Tailwind CSS 4, statischer Export (`out/`)
- Schriften **Inter** und **Inter Tight** selbst gehostet (`app/fonts/`, SIL Open Font License)
- Kein Tracking, keine Cookies, keine externen Requests beim Seitenaufruf – nur das Formular sendet beim Absenden an `NEXT_PUBLIC_FORM_ENDPOINT`

## Setup

Voraussetzung: Node.js ≥ 20 (empfohlen 22).

```bash
npm install
cp .env.example .env.local   # Werte eintragen (optional für lokal)
npm run dev                  # http://localhost:3000
```

## Build

```bash
npm run build    # erzeugt Bildvarianten + statische Seite in out/
npm start        # out/ lokal ansehen (npx serve)
npm run lint     # TypeScript-Prüfung
```

`npm run dev` und `npm run build` erzeugen vorab automatisch verkleinerte WebP-Varianten aller Bilder aus
`public/images/` (Skript `scripts/build-images.mjs`, Ausgabe `public/images/_generated/`, nicht im Git).

## Deploy

**Vercel:** Repository importieren, Framework „Next.js“ wird erkannt. Unter *Settings → Environment Variables*
`NEXT_PUBLIC_FORM_ENDPOINT` und `NEXT_PUBLIC_SITE_URL` setzen, dann deployen.

**Netlify:** Repository importieren – `netlify.toml` liegt bei (Build `npm run build`, Publish `out`, Caching-Header).
Umgebungsvariablen unter *Site configuration → Environment variables* setzen.

**Anderer Webspace:** `npm run build` lokal ausführen und den Inhalt von `out/` hochladen.

> Variablen mit `NEXT_PUBLIC_` werden beim Build in die Seite eingebaut. Nach einer Änderung neu deployen.

### Formular einrichten (z. B. Formspree)

1. Bei Formspree ein Formular anlegen, Endpoint kopieren (`https://formspree.io/f/xxxxxxx`).
2. Als `NEXT_PUBLIC_FORM_ENDPOINT` hinterlegen und neu deployen.
3. Das Formular sendet JSON (`name, company, trade, size, phone, email, callback, message, datenschutz_akzeptiert, _subject`).
   Ein Honeypot-Feld (`_gotcha`) fängt einfache Bots ab, ohne reCAPTCHA.
4. Formulardienst in der Datenschutzerklärung nennen (Auftragsverarbeitung, ggf. Drittland).

Jeder andere Endpoint, der JSON per `POST` annimmt und mit Status 2xx antwortet, funktioniert ebenso.

## Texte und Bilder tauschen

| Was | Wo |
|---|---|
| Alle Texte der Startseite, Firmendaten, Telefon, Preis | `content/de.ts` |
| Impressum / Datenschutz | `app/impressum/page.tsx`, `app/datenschutz/page.tsx` |
| Fotos (Hero, Büro, Baustelle) | `public/images/hero.jpg`, `buero.jpg`, `baustelle.jpg` – gleiche Dateinamen, Querformat, ≥ 2560 px breit |
| Social-Media-Vorschau | `public/images/og.jpg` (1200 × 630 px) |
| Farben, Schriften, Animation | `app/globals.css` (`@theme`) |
| Favicon | `app/icon.svg`, `app/apple-icon.png`, `public/favicon.ico` |

Alle offenen Platzhalter: **[PLATZHALTER.md](./PLATZHALTER.md)**.

## Aufbau

```
app/
  layout.tsx           Schriften, Metadaten, Open Graph, Skip-Link
  page.tsx             Startseite (Reihenfolge der Sektionen)
  impressum/, datenschutz/
  sitemap.ts, robots.ts
  globals.css          Design-Tokens, Fokus, Scroll-Snap, Einblendungen
components/
  Nav, Section, PillButton, Steps, Columns, ResultCard, Faq, ContactForm, Footer,
  LegalPage, JsonLd (ProfessionalService), RevealObserver, SnapScroll
content/de.ts          alle Texte
lib/image-loader.ts    Loader für next/image im statischen Export
scripts/build-images.mjs
```

## Selbst-Check (Stand Erstellung)

**Lighthouse 12** gegen den statischen Build (`out/`, lokaler Server mit gzip):

| Seite | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Startseite, Desktop | 100 | 100 | 100 | 100 |
| Startseite, Mobil (Standard-Drosselung) | 94 | 100 | 100 | 100 |
| Startseite, Mobil (CPU-Drosselung an Testrechner angepasst, 3×) | 97 | – | – | – |
| Impressum / Datenschutz, Mobil | 95–96 | 100 | 100 | 100 |

Der Mobil-Wert wurde in einem Cloud-Container mit langsamer CPU gemessen (Lighthouse-Benchmark-Index 1211;
die Standard-Drosselung 4× ist für schnellere Rechner kalibriert). Gemessene Ladezeit im Container: LCP < 0,1 s,
CLS 0. Nach dem Deploy mit [PageSpeed Insights](https://pagespeed.web.dev/) gegenprüfen. Der verbleibende Abzug
stammt aus der React/Next-Laufzeit (~120 KB JS, Hydration).

**Responsive:** Screenshots bei 375 px und 1440 px geprüft – kein horizontales Scrollen, Buttons auf Mobil
untereinander in voller Breite, Ergebnis-Tabelle auf Mobil als Liste, Mobil-Menü als Vollbild-Overlay.

**Tastatur (automatisiert mit Playwright geprüft):**
- Skip-Link → Wortmarke → 4 Anker-Links → „Anfragen“ → Hero-Buttons → …
- Formular: Name → Betrieb → Gewerk → Mitarbeitende → Telefon → E-Mail → Rückrufzeit → Nachricht →
  Datenschutz-Checkbox → Link Datenschutzerklärung → Absenden. Honeypot ist nicht erreichbar.
- Leeres Absenden: Fehlerzusammenfassung erhält Fokus (`role="alert"`), Felder mit `aria-invalid` und
  verknüpften Fehlermeldungen; Links in der Zusammenfassung springen ins Feld.
- Erfolgreiches Absenden (Endpoint gemockt): Erfolgsmeldung erhält Fokus, Daten werden als JSON gesendet.
- Mobil-Menü: Fokus springt ins Menü, bleibt darin gefangen, `Escape` schließt und gibt den Fokus zurück.
- Kein externer Request beim Seitenaufruf (geprüft auf 375 px und 1440 px).

**Barrierefreiheit:** eine H1, H2 je Sektion, H3 für Unterpunkte; `lang="de"`; sichtbare Fokus-Ringe (auf Dunkel
in hellem Akzent `#9DB4F5`, da `#2F5BD3` dort nur 3:1 erreicht); Touch-Targets ≥ 44 px;
`prefers-reduced-motion` schaltet Einblendungen und Smooth-Scroll ab.
