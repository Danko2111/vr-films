"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { VideoModal } from "./VideoModal";

type VideoModalContextValue = {
  openVideo: (youtubeId: string, title: string) => void;
};

const VideoModalContext = createContext<VideoModalContextValue | null>(null);

type ActiveVideo = { youtubeId: string; title: string } | null;

/** Owns the single site-wide YouTube lightbox. */
export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<ActiveVideo>(null);

  const openVideo = useCallback((youtubeId: string, title: string) => {
    setActive({ youtubeId, title });
  }, []);
  const close = useCallback(() => setActive(null), []);

  const value = useMemo(() => ({ openVideo }), [openVideo]);

  return (
    <VideoModalContext value={value}>
      {children}
      <VideoModal video={active} onClose={close} />
    </VideoModalContext>
  );
}

export function useVideoModal() {
  const context = useContext(VideoModalContext);
  if (!context) {
    throw new Error("useVideoModal must be used inside <VideoModalProvider>");
  }
  return context;
}
