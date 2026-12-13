"use client";

import type { Work } from "@/types/content";
import { useHoverVideo } from "@/hooks/useHoverVideo";
import { useInView } from "@/hooks/useInView";
import { useVideoModal } from "@/components/video/VideoModalProvider";
import { Container } from "@/components/ui/Container";
import { WorkMedia } from "./WorkMedia";

/** Full-bleed project panel used on the home page. */
export function FeaturedWork({ work }: { work: Work }) {
  const { openVideo } = useVideoModal();
  const { videoRef, triggerProps } = useHoverVideo();
  const { ref: captionRef, inView: captionVisible } = useInView<HTMLSpanElement>(0.25);

  return (
    <button
      type="button"
      onClick={() => openVideo(work.youtubeId, work.title)}
      aria-label={`Play ${work.title}`}
      className="group relative block h-[calc(47vh+20px)] min-h-[340px] w-full cursor-pointer overflow-hidden bg-ink text-left"
      {...triggerProps}
    >
      <WorkMedia
        work={work}
        videoRef={videoRef}
        sizes="100vw"
        hoverScale="group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
      />

      <span
        ref={captionRef}
        className={`pointer-events-none absolute inset-x-0 bottom-11 z-10 block transition-[opacity,translate] duration-800 ease-out-expo ${
          captionVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        }`}
      >
        <Container as="span" className="block [text-shadow:0_1px_4px_rgb(0_0_0/0.4)]">
          <span className="mb-1 block text-[0.72rem] font-semibold tracking-[2px] text-white/90 uppercase">
            {work.category}
          </span>
          <span className="block text-[clamp(1.4rem,2.5vw,2.1rem)] font-bold tracking-[-0.5px]">
            {work.title}
          </span>
        </Container>
      </span>
    </button>
  );
}
