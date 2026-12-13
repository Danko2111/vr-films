import type { Work } from "@/types/content";
import { WorkCard } from "./WorkCard";

/**
 * Two-column grid. When the count is odd, the last card is centred at half
 * width on large screens.
 */
export function WorksGrid({ works }: { works: Work[] }) {
  return (
    <ul className="grid gap-12.5 lg:grid-cols-2 lg:gap-10">
      {works.map((work, index) => (
        <li
          key={work.slug}
          className="lg:last:odd:col-span-full lg:last:odd:mx-auto lg:last:odd:w-1/2"
        >
          <WorkCard work={work} preload={index < 2} />
        </li>
      ))}
    </ul>
  );
}
