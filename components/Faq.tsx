type Item = { q: string; a: string };

/** Accordion mit <details>/<summary>, funktioniert ohne JavaScript */
export function Faq({ items }: { items: Item[] }) {
  return (
    <div className="faq mx-auto w-full max-w-3xl divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group reveal">
          <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-left">
            <h3 className="font-display text-lg font-semibold sm:text-xl">{item.q}</h3>
            <span aria-hidden="true" className="faq-icon relative h-4 w-4 shrink-0 text-ink" />
          </summary>
          <p className="max-w-2xl pb-6 text-[1.0625rem] leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
