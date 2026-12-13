"use client";

import { useCallback, useRef } from "react";

/**
 * Plays a muted preview while its trigger is hovered or focused, and rewinds
 * it when the pointer or focus leaves.
 */
export function useHoverVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = useCallback(() => {
    // Browsers may reject play() (e.g. data saver); the poster stays visible.
    videoRef.current?.play().catch(() => {});
  }, []);

  const reset = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  }, []);

  return {
    videoRef,
    triggerProps: {
      onMouseEnter: play,
      onMouseLeave: reset,
      onFocus: play,
      onBlur: reset,
    },
  };
}
