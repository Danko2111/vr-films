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

/** Large serif page heading. */
export function PageTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={`font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] font-bold tracking-[1px] uppercase select-none ${className}`}
    >
      {children}
    </h1>
  );
}
