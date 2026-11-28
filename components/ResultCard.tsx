import { result } from "@/content/de";

/** Gestaltetes Mockup des Ergebnis-Dokuments (kein Bild) */
export function ResultCard() {
  const c = result.columns;
  return (
    <figure className="reveal relative mx-auto w-full max-w-4xl rounded-2xl bg-paper text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)]">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-8 sm:py-6">
        <div>
          <p className="font-display text-lg font-semibold">{result.cardTitle}</p>
          <p className="mt-1 text-sm text-muted">{result.cardMeta}</p>
        </div>
        <span className="inline-flex items-center rounded-full border-2 border-dashed border-accent px-3 py-1 text-xs font-semibold tracking-[0.12em] text-accent uppercase">
          {result.badge}
        </span>
      </div>

      {/* Desktop: Tabelle */}
      <table className="hidden w-full text-left text-[0.95rem] md:table">
        <caption className="sr-only">
          {result.badge}: {result.cardTitle}. {result.cardMeta}
        </caption>
        <thead>
          <tr className="text-xs tracking-[0.08em] text-muted uppercase">
            <th scope="col" className="w-16 py-3 pl-8 font-semibold">
              <span className="sr-only">Rang</span>
            </th>
            <th scope="col" className="py-3 pr-4 font-semibold">{c.step}</th>
            <th scope="col" className="py-3 pr-4 font-semibold">{c.problem}</th>
            <th scope="col" className="py-3 pr-4 text-right font-semibold whitespace-nowrap">{c.amount}</th>
            <th scope="col" className="py-3 pr-8 font-semibold">{c.action}</th>
          </tr>
        </thead>
        <tbody>
          {result.rows.map((r, i) => (
            <tr key={r.step} className="border-t border-line align-top">
              <td className="py-4 pl-8 pr-3 font-display font-semibold text-muted tabular-nums">{i + 1}</td>
              <th scope="row" className="py-4 pr-4 font-semibold">{r.step}</th>
              <td className="py-4 pr-4 text-muted">{r.problem}</td>
              <td className="py-4 pr-4 text-right font-display font-semibold whitespace-nowrap tabular-nums">{r.amount}</td>
              <td className="py-4 pr-8">{r.action}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-ink">
            <td />
            <th scope="row" colSpan={2} className="py-4 pr-4 font-semibold">{result.totalLabel}</th>
            <td className="py-4 pr-4 text-right font-display text-lg font-semibold whitespace-nowrap">{result.total}</td>
            <td className="pr-8" />
          </tr>
        </tfoot>
      </table>

      {/* Mobil: Liste */}
      <ol className="divide-y divide-line md:hidden">
        {result.rows.map((r, i) => (
          <li key={r.step} className="px-5 py-4">
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-semibold">
                <span className="mr-2 font-display text-muted tabular-nums">{i + 1}</span>
                {r.step}
              </p>
              <p className="font-display font-semibold whitespace-nowrap">{r.amount}</p>
            </div>
            <dl className="mt-2 grid gap-1 text-sm">
              <div>
                <dt className="sr-only">{c.problem}</dt>
                <dd className="text-muted">{r.problem}</dd>
              </div>
              <div className="flex gap-1">
                <dt className="font-semibold">{c.action}:</dt>
                <dd>{r.action}</dd>
              </div>
            </dl>
          </li>
        ))}
        <li className="flex items-baseline justify-between gap-3 border-t-2 border-ink px-5 py-4">
          <p className="font-semibold">{result.totalLabel}</p>
          <p className="font-display font-semibold">{result.total}</p>
        </li>
      </ol>
    </figure>
  );
}
