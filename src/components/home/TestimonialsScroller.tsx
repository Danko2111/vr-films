"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef } from "react";
import type { Testimonial } from "@/types/content";

/**
 * Where each card sits on the pinned stage, and the slice of the section's
 * scroll progress (0–1) over which it travels from below to above the viewport.
 * Slots are matched to testimonials by index.
 */
const SLOTS = [
  { position: "top-1/4 lg:left-1/2 lg:-ml-[175px]", travel: [0.02, 0.55] },
  { position: "top-[33%] lg:right-[8%] lg:left-auto", travel: [0.18, 0.75] },
  { position: "top-[41%] lg:left-[8%]", travel: [0.35, 0.96] },
] as const;

const TRAVEL_VH = 100;

/** Maps overall progress to a card offset: +100vh (below) → -100vh (above). */
function cardOffset(progress: number, [start, end]: readonly [number, number]) {
  if (progress <= start) return TRAVEL_VH;
  if (progress >= end) return -TRAVEL_VH;
  const local = (progress - start) / (end - start);
  return TRAVEL_VH - local * TRAVEL_VH * 2;
}

/**
 * A tall section with a pinned "Client Results" stage. As the visitor scrolls
 * through it, testimonial cards drift up across the stage one after another.
 */
export function TestimonialsScroller({ testimonials }: { testimonials: Testimonial[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const update = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const scrollable = section.offsetHeight - window.innerHeight;
    const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / scrollable));

    cardRefs.current.forEach((card, index) => {
      const slot = SLOTS[index % SLOTS.length];
      if (card) card.style.transform = `translateY(${cardOffset(progress, slot.travel)}vh)`;
    });
  }, []);

  useLenis(update);

  // Position cards correctly on first paint and when the viewport changes.
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  return (
    <section
      ref={sectionRef}
      aria-label="Client testimonials"
      className="relative h-[350vh] w-full bg-mist text-[#111]"
    >
      <div className="sticky top-0 flex h-svh w-full items-center justify-center overflow-hidden">
        <h2 className="absolute z-0 w-full px-5 text-center text-[clamp(3.5rem,11vw,12rem)] font-black tracking-[-1px] whitespace-nowrap text-mist-deep uppercase select-none">
          Client Results
        </h2>

        <div className="absolute z-10 size-full max-w-[1100px]">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.client}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              style={{ transform: `translateY(${TRAVEL_VH}vh)` }}
              className={`absolute left-[6vw] flex min-h-[220px] w-[88vw] flex-col rounded-[14px] bg-white p-7 shadow-[0_15px_35px_rgb(0_0_0/0.08)] will-change-transform lg:w-[350px] ${
                SLOTS[index % SLOTS.length].position
              }`}
            >
              <header className="mb-3 flex items-center gap-3.5 border-b border-black/8 pb-3">
                <Image
                  src={testimonial.logo}
                  alt=""
                  width={36}
                  height={36}
                  className="media-locked size-9 rounded-full object-cover"
                />
                <h3 className="text-[1.05rem] font-extrabold tracking-[0.5px] text-[#0a0a0a]">
                  {testimonial.client}
                </h3>
              </header>
              <blockquote className="text-[0.92rem] leading-normal font-medium text-[#222]">
                {testimonial.quote}
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
