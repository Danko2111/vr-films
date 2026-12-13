"use client";

import type { Work } from "@/types/content";
import { useAutoplayVideo } from "@/hooks/useAutoplayVideo";
import { useVideoModal } from "@/components/video/VideoModalProvider";
import { WorkLabels } from "./WorkLabels";
import { WorkMedia } from "./WorkMedia";

/** Large 16:9 project tile for the Works grid, with its labels overlaid on the footage. */
export function WorkCard({ work, preload = false }: { work: Work; preload?: boolean }) {
  const { openVideo } = useVideoModal();
  const { videoRef, playing, onPlaying } = useAutoplayVideo();

  return (
    <button
      type="button"
      onClick={() => openVideo(work.youtubeId, work.title)}
      aria-label={`Play ${work.title}`}
      // isolate + mask keep the rounded corners clipping cleanly over the video.
      className="group relative isolate block aspect-video w-full cursor-pointer overflow-hidden rounded-lg transition-[border-radius] duration-300 ease-out hover:rounded-3xl focus-visible:rounded-3xl bg-ink-raised text-left [mask-image:radial-gradient(white,black)]"
    >
      <WorkMedia
        work={work}
        videoRef={videoRef}
        playing={playing}
        onPlaying={onPlaying}
        sizes="(min-width: 1024px) 50vw, 100vw"
        preload={preload}
      />

      <WorkLabels work={work} />
    </button>
  );
}
