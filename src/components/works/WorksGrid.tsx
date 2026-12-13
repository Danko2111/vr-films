import type { Work } from "@/types/content";
import { WorkCard } from "./WorkCard";

/**
 * Two large columns on desktop, one on mobile. A lone tile on the last row
 * simply takes the left cell, like any other grid item.
 */
export function WorksGrid({ works }: { works: Work[] }) {
  return (
    <ul className="grid gap-2 lg:grid-cols-2">
      {works.map((work, index) => (
        <li key={work.slug}>
          <WorkCard work={work} preload={index < 2} />
        </li>
      ))}
    </ul>
  );
}
