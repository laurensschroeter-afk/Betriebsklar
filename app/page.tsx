import { Nav } from "@/components/Nav";
import { Section } from "@/components/Section";
import { PillButton, ButtonRow } from "@/components/PillButton";
import { Steps } from "@/components/Steps";
import { Columns } from "@/components/Columns";
import { ResultCard } from "@/components/ResultCard";
import { Faq } from "@/components/Faq";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/RevealObserver";
import { SnapScroll } from "@/components/SnapScroll";
import { JsonLd } from "@/components/JsonLd";
import { hero, problem, steps, result, audience, pricing, after, faq, contact } from "@/content/de";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* 1 · Hero */}
        <Section
          tone="dark"
          titleAs="h1"
          title={hero.title}
          text={hero.text}
          image={{ ...hero.image, priority: true }}
          actions={
            <ButtonRow>
              <PillButton tone="dark" href={hero.primary.href}>{hero.primary.label}</PillButton>
              <PillButton tone="dark" variant="secondary" href={hero.secondary.href}>{hero.secondary.label}</PillButton>
            </ButtonRow>
          }
        />

        {/* 2 · Problem */}
        <Section id="problem" title={problem.title}>
          <Columns items={problem.items} />
        </Section>

        {/* 3 · Ablauf */}
        <Section
          id="ablauf"
          title={steps.title}
          actions={
            <ButtonRow>
              <PillButton href={steps.primary.href}>{steps.primary.label}</PillButton>
            </ButtonRow>
          }
        >
          <Steps items={steps.items} />
        </Section>

        {/* 4 · Ergebnis */}
        <Section
          id="ergebnis"
          tone="dark"
          title={result.title}
          text={result.text}
          actions={
            <ButtonRow>
              <PillButton tone="dark" href={result.primary.href}>{result.primary.label}</PillButton>
            </ButtonRow>
          }
        >
          <ResultCard />
        </Section>

        {/* 5 · Für wen */}
        <Section
          id="fuer-wen"
          title={audience.title}
          actions={
            <ButtonRow>
              <PillButton href={audience.primary.href}>{audience.primary.label}</PillButton>
            </ButtonRow>
          }
        >
          <ul className="reveal mx-auto flex max-w-3xl flex-wrap justify-center gap-3" aria-label="Zielgruppe">
            {audience.chips.map((c) => (
              <li
                key={c}
                className="inline-flex min-h-12 items-center rounded-full bg-ink/[0.05] px-6 text-lg font-semibold ring-1 ring-inset ring-ink/10"
              >
                {c}
              </li>
            ))}
          </ul>
        </Section>

        {/* 6 · Preis und Förderung */}
        <Section id="preis" title={pricing.title} className="border-t border-line">
          <div className="reveal mx-auto w-full max-w-xl rounded-3xl bg-white/60 p-8 text-center shadow-[0_20px_60px_-30px_rgba(23,26,32,0.35)] ring-1 ring-line sm:p-12">
            <p className="text-sm font-semibold tracking-[0.12em] text-muted uppercase">{pricing.label}</p>
            <p className="mt-4 font-display font-semibold tracking-[-0.02em]">
              <span className="text-2xl text-muted">{pricing.pricePrefix} </span>
              <span className="text-5xl sm:text-6xl">{pricing.price}</span>
            </p>
            <p className="mt-2 text-muted">({pricing.priceNote})</p>
            <p className="mx-auto mt-8 max-w-md border-t border-line pt-8 leading-relaxed text-muted">{pricing.funding}</p>
            <div className="mt-8 flex justify-center">
              <PillButton href={pricing.primary.href}>{pricing.primary.label}</PillButton>
            </div>
          </div>
        </Section>

        {/* 7 · Und danach? */}
        <Section id="danach" tone="dark" title={after.title} image={after.image}>
          <Columns items={after.items} tone="dark" />
        </Section>

        {/* 8 · FAQ */}
        <Section id="faq" title={faq.title}>
          <Faq items={faq.items} />
        </Section>

        {/* 9 · Anfrage */}
        <Section id="anfrage" tone="dark" title={contact.title} text={contact.text} image={contact.image}>
          <ContactForm />
        </Section>
      </main>
      <Footer />
      <RevealObserver />
      <SnapScroll />
      <JsonLd />
    </>
  );
}
