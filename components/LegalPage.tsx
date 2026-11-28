import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Nav variant="solid" />
      <main id="main" tabIndex={-1} className="outline-none">
        <article className="mx-auto max-w-3xl px-5 pt-32 pb-24 sm:px-8">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">{title}</h1>
          <p className="mt-6 rounded-xl border-2 border-dashed border-accent bg-accent/[0.06] p-4 text-[0.95rem] text-ink">
            <strong>Platzhalter:</strong> Alle Angaben in eckigen Klammern vor dem Livegang ersetzen und den Text
            rechtlich prüfen lassen (z. B. durch Anwalt oder einen Generator wie den der IT-Recht-Kanzlei / eRecht24).
          </p>
          <div className="legal mt-10 space-y-6 leading-relaxed text-muted [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-ink [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
