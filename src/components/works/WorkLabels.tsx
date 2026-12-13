import type { Work } from "@/types/content";

/** Hidden until the tile is hovered or focused; always shown on touch screens. */
const HOVER_REVEAL =
  "opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100";

/**
 * Overlay labels for a work tile along the bottom: the client name left
 * (turns soft yellow when the parent `group` tile is hovered or focused) with
 * the project type and year bottom-right, revealed on hover. Touch screens can't
 * hover, so they always show the type and year. The type truncates first.
 */
export function WorkLabels({ work }: { work: Work }) {
  return (
    <span className="pointer-events-none absolute inset-0 z-10 block">
      {/* Soft fade so the labels stay legible over bright footage. */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/60 to-transparent"
      />
      <span className="absolute right-4 bottom-4 left-4 flex items-baseline justify-between gap-4 [text-shadow:0_1px_6px_rgb(0_0_0/0.5)] sm:right-6 sm:bottom-5 sm:left-6">
        <span className="max-w-full shrink-0 truncate text-xl font-bold tracking-[-0.3px] whitespace-nowrap text-white transition-colors duration-300 group-hover:text-highlight group-focus-visible:text-highlight sm:text-2xl lg:text-[1.75rem]">
          {work.title}
        </span>
        <span
          className={`${HOVER_REVEAL} min-w-0 truncate text-sm whitespace-nowrap text-white/85 sm:text-base`}
        >
          {work.category}
          <span aria-hidden className="mx-2 opacity-60">
            ·
          </span>
          {work.year}
        </span>
      </span>
    </span>
  );
}
