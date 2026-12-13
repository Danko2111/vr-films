"use client";

import type { Work } from "@/types/content";
import { useAutoplayVideo } from "@/hooks/useAutoplayVideo";
import { useVideoModal } from "@/components/video/VideoModalProvider";
import { WorkLabels } from "./WorkLabels";
import { WorkMedia } from "./WorkMedia";

/** Edge-to-edge project tile for the home page grid. */
export function FeaturedWork({ work }: { work: Work }) {
  const { openVideo } = useVideoModal();
  const { videoRef, playing, onPlaying } = useAutoplayVideo();

  return (
    <button
      type="button"
      onClick={() => openVideo(work.youtubeId, work.title)}
      aria-label={`Play ${work.title}`}
      className="group relative isolate block aspect-4/3 w-full cursor-pointer overflow-hidden bg-ink text-left md:aspect-video"
    >
      <WorkMedia
        work={work}
        videoRef={videoRef}
        playing={playing}
        onPlaying={onPlaying}
        sizes="(min-width: 768px) 50vw, 100vw"
        hoverScale="group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
      />

      <WorkLabels work={work} />
    </button>
  );
}
