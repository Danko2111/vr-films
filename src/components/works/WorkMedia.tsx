import Image from "next/image";
import type { Ref } from "react";
import type { Work } from "@/types/content";

type WorkMediaProps = {
  work: Work;
  videoRef: Ref<HTMLVideoElement>;
  /** True once the preview is rendering frames; it fades in only then. */
  playing: boolean;
  onPlaying: () => void;
  sizes: string;
  /** Optional hover zoom classes, applied to the single wrapper around both layers. */
  hoverScale?: string;
  preload?: boolean;
};

/**
 * Poster still with a muted preview loop stacked on top. Playback is driven by
 * `useAutoplayVideo`. Both layers sit in one wrapper that does any hover zoom,
 * so they never drift against each other.
 */
export function WorkMedia({
  work,
  videoRef,
  playing,
  onPlaying,
  sizes,
  hoverScale = "",
  preload = false,
}: WorkMediaProps) {
  return (
    <span
      className={`absolute inset-0 block scale-[1.002] transition-[scale] duration-800 ease-out-expo will-change-[scale] ${hoverScale}`}
    >
      <Image
        src={work.poster}
        alt=""
        fill
        sizes={sizes}
        preload={preload}
        placeholder="blur"
        className="media-locked object-cover"
      />
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        onPlaying={onPlaying}
        className={`media-locked absolute inset-0 size-full object-cover transition-opacity duration-500 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src={work.previewSrc} type="video/mp4" />
      </video>
    </span>
  );
}
