import type { ReactNode } from "react";

/** Small "// LABEL" line that sits above page titles. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-bold tracking-[3px] text-muted uppercase">
      {"// "}
      {children}
    </p>
  );
}

/** Large uppercase page heading in the site sans. */
export function PageTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={`text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] font-extrabold tracking-[-0.02em] uppercase select-none ${className}`}
    >
      {children}
    </h1>
  );
}
