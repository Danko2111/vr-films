"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";

type VideoModalProps = {
  video: { youtubeId: string; title: string } | null;
  onClose: () => void;
};

const embedUrl = (youtubeId: string) =>
  `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`;

export function VideoModal({ video, onClose }: VideoModalProps) {
  const lenis = useLenis();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const open = video !== null;

  // Freeze page scroll, listen for Escape, and move focus into the dialog.
  useEffect(() => {
    if (!open) return;

    lenis?.stop();
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lenis?.start();
      previouslyFocused?.focus();
    };
  }, [open, lenis, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video ? `${video.title} video` : undefined}
      inert={!open}
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-300 ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} />

      <div className="relative aspect-video w-[90vw] max-w-[1100px]">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute -top-11 right-0 cursor-pointer text-lg font-semibold tracking-[2px] uppercase"
        >
          × Close
        </button>

        <div className="size-full overflow-hidden rounded-lg bg-black shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
          {/* Unmounting the iframe on close is what stops playback. */}
          {video && (
            <iframe
              key={video.youtubeId}
              src={embedUrl(video.youtubeId)}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="size-full border-0"
            />
          )}
        </div>
      </div>
    </div>
  );
}
