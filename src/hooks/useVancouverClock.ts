"use client";

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: siteConfig.timeZone,
  hour12: false,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => formatter.format(new Date());
// The server can't know the visitor's render time, so it renders a placeholder.
const getServerSnapshot = () => "--:--:--";

/** Current studio time, updated every second. */
export function useVancouverClock() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
