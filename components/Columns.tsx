type Item = { title: string; text: string };

/** Drei kompakte Spalten mit H3 und kurzem Text */
export function Columns({ items, tone = "light" }: { items: Item[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ul className="grid gap-10 md:grid-cols-3 md:gap-10">
      {items.map((item, i) => (
        <li
          key={item.title}
          className={`reveal border-t pt-6 ${dark ? "border-paper/20" : "border-line"}`}
          style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
        >
          <h3 className="font-display text-2xl font-semibold tracking-[-0.01em]">{item.title}</h3>
          <p className={`mt-3 max-w-sm text-[1.0625rem] leading-relaxed ${dark ? "text-muted-dark" : "text-muted"}`}>
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}
