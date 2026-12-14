import type { ReactNode } from "react";

/** Small "// LABEL" line that sits above page titles. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs text-muted uppercase">
      {"// "}
      {children}
    </p>
  );
}

/** Large uppercase page heading. Callers set the tracking to match the size they use (see --tracking-heading-* in globals.css). */
export function PageTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={`text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] uppercase select-none ${className}`}
    >
      {children}
    </h1>
  );
}
