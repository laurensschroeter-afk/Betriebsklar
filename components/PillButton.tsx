import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Hintergrund, auf dem der Button steht */
  tone?: "light" | "dark";
  variant?: "primary" | "secondary";
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
};

const base =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full px-8 py-3 text-[0.95rem] font-semibold tracking-[0.01em] " +
  "transition-[background-color,color,box-shadow] duration-300 ease-out sm:w-auto sm:min-w-[260px] " +
  "disabled:cursor-not-allowed disabled:opacity-70";

const styles = {
  dark: {
    primary: "bg-paper text-ink hover:bg-white/90",
    secondary: "bg-paper/15 text-paper backdrop-blur-md ring-1 ring-inset ring-paper/25 hover:bg-paper/25",
  },
  light: {
    primary: "bg-ink text-paper hover:bg-ink/85",
    secondary: "bg-ink/[0.07] text-ink ring-1 ring-inset ring-ink/10 hover:bg-ink/[0.12]",
  },
} as const;

export function PillButton({
  children,
  tone = "light",
  variant = "primary",
  href,
  type = "button",
  disabled,
  className = "",
}: Props) {
  const cls = `${base} ${styles[tone][variant]} ${className}`;
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}

export function ButtonRow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4 ${className}`}>
      {children}
    </div>
  );
}
