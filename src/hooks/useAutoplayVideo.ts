"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Plays a muted preview loop while it's on screen and pauses it when it
 * scrolls away, so only visible videos use CPU. `playing` turns true once
 * frames are rendering, so the preview can fade in over its poster without a
 * blank flash. Visitors who prefer reduced motion keep the still poster.
 */
export function useAutoplayVideo(threshold = 0.25) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Browsers may reject play() (e.g. data saver); the poster stays visible.
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [threshold]);

  const onPlaying = useCallback(() => setPlaying(true), []);

  return { videoRef, playing, onPlaying };
}
