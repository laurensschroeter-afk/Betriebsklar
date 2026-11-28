type Step = { title: string; text: string };

export function Steps({ items }: { items: Step[] }) {
  return (
    <ol className="grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-4 lg:gap-8">
      {items.map((s, i) => (
        <li
          key={s.title}
          className="reveal flex gap-5 border-t border-line pt-6 lg:flex-col lg:gap-4"
          style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
        >
          <span aria-hidden="true" className="font-display text-sm font-semibold tracking-widest text-accent tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-display text-xl leading-snug font-semibold text-balance">
              <span className="sr-only">Schritt {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
