import { site, pricing } from "@/content/de";

/** Strukturierte Daten (schema.org/ProfessionalService). Platzhalter in content/de.ts ersetzen. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    legalName: site.company,
    description: site.description,
    url: site.url,
    image: `${site.url}/images/og.jpg`,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      postalCode: site.zip,
      addressLocality: site.city,
      addressCountry: "DE",
    },
    areaServed: site.region,
    knowsLanguage: "de",
    serviceType: "Prozessaufnahme für Handwerksbetriebe",
    priceRange: `ab ${pricing.price}`,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
