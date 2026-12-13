"use client";

import { useVancouverClock } from "@/hooks/useVancouverClock";

export function StudioClock() {
  const time = useVancouverClock();
  return <time className="tabular-nums">{time}</time>;
}
