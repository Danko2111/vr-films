"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

type RevealProps = {
  children: ReactNode;
  /** Distance in px the content rises from as it fades in. */
  offset?: 20 | 30 | 40;
  threshold?: number;
  duration?: "default" | "slow";
  className?: string;
};

const hiddenOffset = {
  20: "translate-y-5",
  30: "translate-y-[30px]",
  40: "translate-y-10",
} as const;

/** Fades and lifts its children into place whenever they scroll into view. */
export function Reveal({
  children,
  offset = 30,
  threshold = 0.15,
  duration = "default",
  className = "",
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>(threshold);
  const timing =
    duration === "slow" ? "duration-800 ease-out-expo" : "duration-800 ease-out";

  return (
    <div
      ref={ref}
      className={`transition-[opacity,translate] ${timing} ${
        inView ? "translate-y-0 opacity-100" : `${hiddenOffset[offset]} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}
