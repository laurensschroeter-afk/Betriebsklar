/**
 * Alle Texte der Seite an einer Stelle.
 *
 * Hinweise zum Bearbeiten:
 * - Nur den Text zwischen den Anführungszeichen ändern.
 * - Eckige Klammern [ … ] markieren Platzhalter, die vor dem Livegang
 *   ersetzt werden müssen (siehe PLATZHALTER.md).
 * - Typografische Anführungszeichen („ “) und Apostrophe (’) sind erlaubt.
 */

export const site = {
  name: "Betriebsklar",
  // Vor Livegang ersetzen bzw. per NEXT_PUBLIC_SITE_URL setzen
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.de",
  title: "Betriebsklar – KI-Prozessaufnahme für Handwerksbetriebe",
  description:
    "Betriebsklar holt das Wissen aus den Köpfen Ihres Teams und zeigt Handwerksbetrieben mit 5–50 Mitarbeitenden, wo Geld liegen bleibt. Prozessaufnahme in rund zwei Wochen.",
  company: "[Firmenname]",
  phone: "[Telefonnummer]",
  // Für tel:-Link, nur Ziffern und +, z. B. "+4930123456"
  phoneHref: "",
  email: "[E-Mail-Adresse]",
  street: "[Straße Hausnummer]",
  zip: "[PLZ]",
  city: "[Ort]",
  region: "[Region / Einzugsgebiet]",
  responseDays: "[2]",
};

export const nav = {
  links: [
    { label: "Ablauf", href: "/#ablauf" },
    { label: "Ergebnis", href: "/#ergebnis" },
    { label: "Preis", href: "/#preis" },
    { label: "FAQ", href: "/#faq" },
  ],
  cta: { label: "Anfragen", href: "/#anfrage" },
  menuOpen: "Menü öffnen",
  menuClose: "Menü schließen",
};

export const hero = {
  title: "Ihr Betrieb. Klar dokumentiert.",
  text: "Wir holen das Wissen aus den Köpfen Ihres Teams und zeigen Ihnen, wo Geld liegen bleibt. In rund zwei Wochen.",
  primary: { label: "Prozessaufnahme anfragen", href: "#anfrage" },
  secondary: { label: "So funktioniert’s", href: "#ablauf" },
  image: {
    src: "/images/hero.jpg",
    alt: "Handwerker bei der Arbeit auf einer Baustelle",
  },
};

export const problem = {
  title: "Das Wissen steckt in den Köpfen, nicht im System.",
  items: [
    {
      title: "Undokumentiert",
      text: "Abläufe, Preise und Sonderfälle kennt oft nur der Meister.",
    },
    {
      title: "Tools greifen nicht",
      text: "Software braucht Daten und Pflege, beides fehlt im Alltag.",
    },
    {
      title: "Geld versickert",
      text: "Nachträge bleiben liegen, Rechnungen gehen spät raus, Angebote dauern.",
    },
  ],
};

export const steps = {
  title: "Vier Schritte. Wenig Aufwand für Ihr Team.",
  items: [
    {
      title: "Kurze Telefon-Interviews",
      text: "15 Minuten pro Person, per Sprache, auch abends aus dem Auto.",
    },
    {
      title: "Zahlen aus Ihren Systemen",
      text: "BWA, Export aus Ihrer Handwerkersoftware, Kalender.",
    },
    {
      title: "Abgleich mit dem Handwerks-Prozessmodell",
      text: "Von der Anfrage bis zur Abrechnung.",
    },
    {
      title: "Ihr Ergebnis auf einer Seite",
      text: "Die fünf größten Geldlecks in € pro Jahr, je mit Maßnahme.",
    },
  ],
  primary: { label: "Prozessaufnahme anfragen", href: "#anfrage" },
};

export const result = {
  title: "Ein Blatt. Fünf Hebel. In Euro.",
  text: "So sieht Ihr Ergebnis aus: knapp, priorisiert und mit konkreten Maßnahmen.",
  badge: "Beispiel",
  cardTitle: "Ergebnis Prozessaufnahme",
  cardMeta: "Musterbetrieb · Darstellung beispielhaft, keine echten Werte",
  columns: {
    step: "Prozessschritt",
    problem: "Problem",
    amount: "Geschätzt pro Jahr",
    action: "Maßnahme",
  },
  rows: [
    {
      step: "Anfrage → Angebot",
      problem: "Angebote brauchen oft mehr als eine Woche.",
      amount: "[€ ____]",
      action: "Angebotsbausteine je Leistung",
    },
    {
      step: "Ausführung",
      problem: "Nachträge werden auf der Baustelle nicht erfasst.",
      amount: "[€ ____]",
      action: "Nachtrag per Handy direkt vor Ort",
    },
    {
      step: "Material",
      problem: "Entnahmen werden keinem Auftrag zugeordnet.",
      amount: "[€ ____]",
      action: "Entnahme beim Auftrag mitbuchen",
    },
    {
      step: "Abrechnung",
      problem: "Rechnungen gehen Wochen nach der Abnahme raus.",
      amount: "[€ ____]",
      action: "Rechnung am Tag der Abnahme",
    },
    {
      step: "Disposition",
      problem: "Doppelte Anfahrten durch fehlende Planung.",
      amount: "[€ ____]",
      action: "Gemeinsame Wochenplanung",
    },
  ],
  totalLabel: "Summe der fünf Hebel",
  total: "[€ ____] pro Jahr",
  primary: { label: "Prozessaufnahme anfragen", href: "#anfrage" },
};

export const audience = {
  title: "Für Betriebe, die wachsen wollen, ohne im Büro zu ersticken.",
  // Gewerke-Schwerpunkt vor Livegang bestätigen
  chips: ["SHK", "Elektro", "PV", "5–50 Mitarbeitende", "mit oder ohne Handwerkersoftware"],
  primary: { label: "Prozessaufnahme anfragen", href: "#anfrage" },
};

export const pricing = {
  title: "Klarer Einstieg.",
  label: "Prozessaufnahme",
  pricePrefix: "ab",
  price: "[1.500 €]",
  priceNote: "netto, Festpreis",
  funding:
    "Je nach Betrieb ist eine Förderung möglich, zum Beispiel über INQA-Coaching. Wir prüfen das gemeinsam mit Ihnen.",
  primary: { label: "Jetzt anfragen", href: "#anfrage" },
};

export const after = {
  title: "Wir setzen mit Ihnen um, wenn Sie wollen.",
  items: [
    {
      title: "Umsetzung",
      text: "1–2 Module in 6–8 Wochen, z. B. Nachträge, Rechnung, Angebot.",
    },
    {
      title: "Betrieb und Cockpit",
      text: "Wir pflegen die Lösungen und zeigen jeden Monat Ihre Kennzahlen.",
    },
    {
      title: "Nachfolge",
      text: "Ein dokumentierter Betrieb ist mehr wert, wir begleiten Sie dabei.",
    },
  ],
  image: {
    src: "/images/buero.jpg",
    alt: "Aufgeräumtes Büro eines Handwerksbetriebs mit Planungsunterlagen",
  },
};

export const faq = {
  title: "Häufige Fragen",
  items: [
    {
      q: "Wie viel Zeit kostet das mein Team?",
      a: "Ca. 15 Minuten pro Person, dazu ein Abschlussgespräch von einer Stunde.",
    },
    {
      q: "Was passiert mit unseren Daten?",
      a: "Verarbeitung in der EU, Auftragsverarbeitungsvertrag, Interviews nur mit Einwilligung. [Details ergänzen]",
    },
    {
      q: "Wir haben keine Handwerkersoftware. Geht das trotzdem?",
      a: "Ja, dann arbeiten wir mit dem, was da ist.",
    },
    {
      q: "Spricht mein Team mit einer KI?",
      a: "Ja, und das sagen wir offen. Die Auswertung prüft ein Mensch.",
    },
    {
      q: "Was kostet die Umsetzung danach?",
      a: "Festpreis pro Modul, vorab klar vereinbart.",
    },
  ],
};

export const contact = {
  title: "Wo bleibt bei Ihnen Geld liegen? Finden wir es heraus.",
  text: "Schreiben Sie uns kurz. Wir rufen Sie zur gewünschten Zeit zurück und klären, ob eine Prozessaufnahme für Ihren Betrieb passt.",
  image: {
    src: "/images/baustelle.jpg",
    alt: "Baustelle eines Handwerksbetriebs bei Tageslicht",
  },
  fields: {
    name: "Name",
    company: "Betrieb",
    trade: "Gewerk",
    size: "Mitarbeitende",
    phone: "Telefon",
    email: "E-Mail",
    callback: "Bevorzugte Rückrufzeit",
    message: "Nachricht",
    messageHint: "optional",
    choose: "Bitte wählen",
    privacyBefore: "Ich habe die ",
    privacyLink: "Datenschutzerklärung",
    privacyAfter: " gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage einverstanden.",
  },
  trades: ["SHK", "Elektro", "PV", "Sonstiges"],
  sizes: ["1–4", "5–9", "10–19", "20–49", "50+"],
  callbackTimes: [
    "Vormittags (8–12 Uhr)",
    "Mittags (12–14 Uhr)",
    "Nachmittags (14–17 Uhr)",
    "Abends (17–19 Uhr)",
    "Egal",
  ],
  required: "Pflichtfeld",
  requiredNote: "Mit * markierte Felder sind Pflichtfelder.",
  errors: {
    name: "Bitte geben Sie Ihren Namen an.",
    company: "Bitte geben Sie den Namen Ihres Betriebs an.",
    phone: "Bitte geben Sie eine Telefonnummer an, unter der wir Sie erreichen.",
    phoneInvalid: "Bitte prüfen Sie die Telefonnummer (nur Ziffern, Leerzeichen, +, -, / und Klammern).",
    email: "Bitte geben Sie Ihre E-Mail-Adresse an.",
    emailInvalid: "Bitte prüfen Sie die E-Mail-Adresse, z. B. name@betrieb.de.",
    privacy: "Bitte bestätigen Sie die Datenschutzerklärung.",
    summary: "Bitte prüfen Sie die markierten Felder:",
    send: "Das hat leider nicht geklappt. Bitte versuchen Sie es noch einmal oder rufen Sie uns an.",
    notConfigured: "Das Formular ist noch nicht eingerichtet. Bitte rufen Sie uns an.",
  },
  submit: "Prozessaufnahme anfragen",
  sending: "Wird gesendet …",
  success: {
    title: "Anfrage gesendet.",
    text: `Danke, wir melden uns innerhalb von ${site.responseDays} Werktagen.`,
  },
  callInstead: "Lieber anrufen?",
};

export const footer = {
  links: [
    { label: "Impressum", href: "/impressum/" },
    { label: "Datenschutz", href: "/datenschutz/" },
    { label: "Kontakt", href: "/#anfrage" },
  ],
};
