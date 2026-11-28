import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  id?: string;
  tone?: "light" | "dark";
  image?: { src: string; alt: string; priority?: boolean };
  /** Überschrift der Sektion (H2, im Hero H1) */
  title: string;
  titleAs?: "h1" | "h2";
  text?: string;
  /** Inhalt in der Mitte */
  children?: ReactNode;
  /** Buttons unten mittig */
  actions?: ReactNode;
  className?: string;
};

export function Section({
  id,
  tone = "light",
  image,
  title,
  titleAs: Title = "h2",
  text,
  children,
  actions,
  className = "",
}: Props) {
  const dark = tone === "dark";
  const headingId = id ? `${id}-title` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`relative isolate flex min-h-screen snap-start flex-col overflow-hidden ${
        dark ? "theme-dark bg-ink text-paper" : "bg-paper text-ink"
      } ${className}`}
    >
      {dark && (
        // Ruhiger Verlauf als Fallback, falls kein Foto vorhanden ist
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_50%_0%,#2a2f38_0%,#171a20_60%)]" />
      )}
      {image && (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="100vw"
            priority={image.priority}
            className="-z-20 object-cover"
          />
          {/* Dezentes Overlay für Textkontrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(23,26,32,0.62)_0%,rgba(23,26,32,0.35)_40%,rgba(23,26,32,0.72)_100%)]"
          />
        </>
      )}

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pt-28 pb-12 sm:px-8 md:pt-32 md:pb-16">
        <header className={`${Title === "h1" ? "" : "reveal "}mx-auto max-w-4xl text-center`}>
          <Title
            id={headingId}
            className="font-display text-[2.25rem] leading-[1.08] font-semibold tracking-[-0.02em] text-balance sm:text-5xl lg:text-[4rem] xl:text-[4.5rem]"
          >
            {title}
          </Title>
          {text && (
            <p className={`mx-auto mt-5 max-w-xl text-lg leading-relaxed text-pretty ${dark ? "text-muted-dark" : "text-muted"}`}>
              {text}
            </p>
          )}
        </header>

        <div className="flex flex-1 flex-col justify-center py-12 md:py-16">{children}</div>

        {actions && <div className="reveal">{actions}</div>}
      </div>
    </section>
  );
}
