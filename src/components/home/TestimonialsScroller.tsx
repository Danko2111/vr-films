"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef } from "react";
import type { Testimonial } from "@/types/content";

/** Where each card sits on the pinned stage. Matched to testimonials by index. */
const SLOT_POSITIONS = [
  "top-1/4 lg:left-1/2 lg:-ml-[175px]",
  "top-[33%] lg:right-[8%] lg:left-auto",
  "top-[41%] lg:left-[8%]",
] as const;

// Motion tuning. All distances are in viewport heights (vh) of page scroll.
/** Cards rise this many vh for every 1vh the visitor scrolls. */
const CARD_SPEED = 1.5;
/** Scroll distance between one card starting to rise and the next. Smaller = cards closer together. */
const CARD_SPACING = 30;
/** The first card starts rising this far before the stage pins, so it arrives without a wait. */
const FIRST_CARD_START = -30;
/** Where the last card is (vh offset) when the stage unpins; it then exits with the page. */
const LAST_CARD_EXIT_OFFSET = -35;
/** Cards wait just below the viewport. */
const START_OFFSET = 100;

const cardStart = (index: number) => FIRST_CARD_START + index * CARD_SPACING;

/** Vertical offset (vh) for a card, given how far into the section the visitor has scrolled. */
function cardOffset(scrolled: number, index: number) {
  const travelled = Math.max(0, scrolled - cardStart(index)) * CARD_SPEED;
  return Math.max(START_OFFSET - travelled, -200);
}

/** Pinned scroll length so the stage releases right as the last card leaves. */
function pinnedLength(cardCount: number) {
  return cardStart(cardCount - 1) + (START_OFFSET - LAST_CARD_EXIT_OFFSET) / CARD_SPEED;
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

    const scrolled = (-section.getBoundingClientRect().top / window.innerHeight) * 100;
    cardRefs.current.forEach((card, index) => {
      if (card) card.style.transform = `translateY(${cardOffset(scrolled, index)}vh)`;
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
      // Stage height (100vh) plus the distance it stays pinned.
      style={{ height: `${100 + pinnedLength(testimonials.length)}vh` }}
      className="relative w-full bg-mist text-[#111]"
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
              style={{ transform: `translateY(${START_OFFSET}vh)` }}
              className={`absolute left-[6vw] flex min-h-[220px] w-[88vw] flex-col rounded-[14px] bg-white p-7 shadow-[0_15px_35px_rgb(0_0_0/0.08)] will-change-transform lg:w-[350px] ${
                SLOT_POSITIONS[index % SLOT_POSITIONS.length]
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
