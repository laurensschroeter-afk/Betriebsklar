"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/de";

type Props = {
  /** "overlay": transparent über dunklem Hero (Startseite). "solid": immer hell (Unterseiten). */
  variant?: "overlay" | "solid";
};

export function Nav({ variant = "overlay" }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) menuButton.current?.focus();
  }, []);

  // Vollbild-Menü: Scroll sperren, Fokus halten, Escape schließt
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const focusables = () =>
      Array.from(overlay.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "Tab") {
        const items = focusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => window.innerWidth >= 768 && close(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  const light = variant === "solid" || scrolled;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${
        light
          ? "bg-paper/80 text-ink shadow-[0_1px_0_rgba(23,26,32,0.06)] backdrop-blur-xl theme-light"
          : "bg-transparent text-paper theme-dark"
      }`}
    >
      <nav aria-label="Hauptnavigation" className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8 md:h-16">
        <a
          href="/"
          className="inline-flex min-h-11 items-center font-display text-lg font-semibold tracking-[-0.01em]"
          aria-label={`${site.name} – zur Startseite`}
        >
          {site.name}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-semibold transition-colors ${
                  light ? "hover:bg-ink/[0.06]" : "hover:bg-paper/15"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={nav.cta.href}
            className={`hidden min-h-11 items-center rounded-full px-5 text-[0.9375rem] font-semibold transition-colors md:inline-flex ${
              light ? "bg-ink text-paper hover:bg-ink/85" : "bg-paper/15 text-paper ring-1 ring-inset ring-paper/25 backdrop-blur-md hover:bg-paper/25"
            }`}
          >
            {nav.cta.label}
          </a>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <span className="sr-only">{nav.menuOpen}</span>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M3 7h16M3 15h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>
    </header>

      {open && (
        <div
          id="mobile-menu"
          ref={overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Menü"
          className="theme-light fixed inset-0 z-50 flex flex-col bg-paper text-ink md:hidden"
        >
          <div className="flex h-14 items-center justify-between px-5">
            <span className="font-display text-lg font-semibold">{site.name}</span>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full"
              onClick={() => close()}
            >
              <span className="sr-only">{nav.menuClose}</span>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <ul className="flex flex-1 flex-col justify-center gap-2 px-5">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => close(false)}
                  className="flex min-h-14 items-center font-display text-3xl font-semibold tracking-[-0.01em]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-10">
            <a
              href={nav.cta.href}
              onClick={() => close(false)}
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-8 font-semibold text-paper"
            >
              {nav.cta.label}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
