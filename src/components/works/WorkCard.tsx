"use client";

import type { Work } from "@/types/content";
import { useHoverVideo } from "@/hooks/useHoverVideo";
import { useVideoModal } from "@/components/video/VideoModalProvider";
import { WorkMedia } from "./WorkMedia";

/** 16:9 project card used in the Works grid. */
export function WorkCard({ work, preload = false }: { work: Work; preload?: boolean }) {
  const { openVideo } = useVideoModal();
  const { videoRef, triggerProps } = useHoverVideo();

  return (
    <button
      type="button"
      onClick={() => openVideo(work.youtubeId, work.title)}
      aria-label={`Play ${work.title}`}
      className="group flex w-full cursor-pointer flex-col gap-4 text-left"
      {...triggerProps}
    >
      {/* translate-z-0 keeps the rounded corners clipping during the scale. */}
      <span className="relative block aspect-video w-full translate-z-0 overflow-hidden rounded-[10px] border border-line bg-ink-raised">
        <WorkMedia
          work={work}
          videoRef={videoRef}
          sizes="(min-width: 1024px) 50vw, 100vw"
          preload={preload}
          hoverScale="group-hover:scale-[1.035] group-focus-visible:scale-[1.035]"
        />
      </span>

      <span className="flex w-full items-start justify-between gap-4">
        <span>
          <span className="mb-1 block text-xl font-bold tracking-[-0.5px] transition-colors duration-300 group-hover:text-[#b0b0b0]">
            {work.title}
          </span>
          <span className="block text-xs font-semibold tracking-[1.5px] text-muted uppercase">
            {work.category}
          </span>
        </span>
        <span className="text-sm font-semibold tracking-[1px] text-muted">{work.year}</span>
      </span>
    </button>
  );
}
