import { footer, site } from "@/content/de";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="snap-end bg-ink text-muted-dark theme-dark">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-x-6 gap-y-2 px-5 py-6 text-sm sm:flex-row sm:px-8">
        <p>
          © {year} {site.company}
        </p>
        <nav aria-label="Rechtliches">
          <ul className="flex flex-wrap items-center justify-center gap-x-1">
            {footer.links.map((l) => (
              <li key={l.href} className="flex items-center">
                <span aria-hidden="true" className="px-2">·</span>
                <a href={l.href} className="inline-flex min-h-11 items-center hover:text-paper hover:underline underline-offset-4">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
