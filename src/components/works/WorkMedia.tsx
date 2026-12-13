import Image from "next/image";
import type { Ref } from "react";
import type { Work } from "@/types/content";

type WorkMediaProps = {
  work: Work;
  videoRef: Ref<HTMLVideoElement>;
  sizes: string;
  /** Classes applied to both layers on hover of the parent `group`. */
  hoverScale: string;
  preload?: boolean;
};

/**
 * Poster still with a muted preview loop stacked on top. The preview fades in
 * while the parent `group` is hovered; playback is driven by `useHoverVideo`.
 */
export function WorkMedia({ work, videoRef, sizes, hoverScale, preload = false }: WorkMediaProps) {
  const layer =
    "media-locked absolute inset-0 size-full object-cover backface-hidden scale-[1.002] transition-[scale,opacity] duration-800 ease-out-expo";

  return (
    <>
      <Image
        src={work.poster}
        alt=""
        fill
        sizes={sizes}
        preload={preload}
        placeholder="blur"
        className={`${layer} ${hoverScale}`}
      />
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        className={`${layer} opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 ${hoverScale}`}
      >
        <source src={work.previewSrc} type="video/mp4" />
      </video>
    </>
  );
}
