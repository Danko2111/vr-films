"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef } from "react";
import type { Testimonial } from "@/types/content";
import { StarRating } from "@/components/ui/StarRating";

/** Where each card sits on the pinned stage. Matched to testimonials by index. */
// Desktop columns are deliberately uneven (slightly left of centre, inset
// right, near the left edge) so the cards don't read as a rigid grid.
const SLOT_POSITIONS = [
  "top-1/4 lg:left-[44%] lg:-ml-[210px]",
  "top-[33%] lg:right-[13%] lg:left-auto",
  "top-[41%] lg:left-[5%]",
] as const;

// Motion tuning. Distances are fractions of the stage (visible screen) height.
/** Cards rise this far for every unit the visitor scrolls. */
const CARD_SPEED = 1.5;
/** Scroll distance between one card starting to rise and the next. Smaller = cards closer together. */
const CARD_SPACING = 0.27;
/** The first card starts rising this far before the stage pins, so it arrives without a wait. */
const FIRST_CARD_START = -0.3;
/** Where the last card is when the stage unpins; it then exits with the page. */
const LAST_CARD_EXIT_OFFSET = -0.35;
/** Cards wait just below the stage. */
const START_OFFSET = 1;
/** On phones the cards share one column, so this is the smallest gap (px) kept between them. */
const MIN_STACKED_GAP = 48;
/** Difference between neighbouring slots' `top` values in SLOT_POSITIONS on phones. */
const SLOT_STEP = 0.08;

type Layout = { stage: number; spacing: number };

/**
 * Scroll spacing between cards, in px. On phones the cards sit in one column,
 * so the spacing grows if needed to keep the tallest card clear of the next.
 * That matters on real phones, where browser bars make the screen shorter
 * than the cards allow.
 */
function measureLayout(stage: number, cards: (HTMLElement | null)[]): Layout {
  const base = CARD_SPACING * stage;
  if (window.matchMedia("(min-width: 64rem)").matches) return { stage, spacing: base };

  const tallest = Math.max(0, ...cards.map((card) => card?.offsetHeight ?? 0));
  const needed = (tallest + MIN_STACKED_GAP - SLOT_STEP * stage) / CARD_SPEED;
  return { stage, spacing: Math.max(base, needed) };
}

const cardStart = ({ stage, spacing }: Layout, index: number) => FIRST_CARD_START * stage + index * spacing;

/** Vertical offset (px) for a card, given how far (px) into the section the visitor has scrolled. */
function cardOffset(layout: Layout, scrolled: number, index: number) {
  const travelled = Math.max(0, scrolled - cardStart(layout, index)) * CARD_SPEED;
  return Math.max(START_OFFSET * layout.stage - travelled, -2 * layout.stage);
}

/** Pinned scroll length (px) so the stage releases right as the last card leaves. */
function pinnedLength(layout: Layout, cardCount: number) {
  return (
    cardStart(layout, cardCount - 1) +
    ((START_OFFSET - LAST_CARD_EXIT_OFFSET) * layout.stage) / CARD_SPEED
  );
}

/** Section height (vh) for the first render, before the stage is measured. */
function fallbackHeightVh(cardCount: number) {
  return 100 * (1 + pinnedLength({ stage: 1, spacing: CARD_SPACING }, cardCount));
}

/**
 * A tall section with a pinned "Client Results" stage. As the visitor scrolls
 * through it, testimonial cards drift up across the stage one after another.
 */
export function TestimonialsScroller({ testimonials }: { testimonials: Testimonial[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const layoutRef = useRef<Layout | null>(null);

  const update = useCallback(() => {
    const section = sectionRef.current;
    const layout = layoutRef.current;
    if (!section || !layout) return;

    const scrolled = -section.getBoundingClientRect().top;
    cardRefs.current.forEach((card, index) => {
      if (card) card.style.transform = `translateY(${cardOffset(layout, scrolled, index)}px)`;
    });
  }, []);

  useLenis(update);

  // Measure the stage and cards, size the section to match, and re-measure
  // whenever either changes size (rotation, font load, browser bars).
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const relayout = () => {
      const layout = measureLayout(stage.clientHeight, cardRefs.current);
      layoutRef.current = layout;
      section.style.height = `${layout.stage + pinnedLength(layout, testimonials.length)}px`;
      update();
    };

    relayout();
    const observer = new ResizeObserver(relayout);
    observer.observe(stage);
    cardRefs.current.forEach((card) => card && observer.observe(card));
    return () => observer.disconnect();
  }, [testimonials.length, update]);

  return (
    <section
      ref={sectionRef}
      aria-label="Client testimonials"
      // Replaced with a measured height once mounted.
      style={{ height: `${fallbackHeightVh(testimonials.length)}vh` }}
      className="relative w-full bg-[#111315] text-white"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-svh w-full items-center justify-center overflow-hidden">
        <h2 className="absolute z-0 w-full px-5 text-center text-[clamp(2.5rem,11.5vw,14rem)] lg:text-[clamp(4rem,12vw,14rem)] tracking-heading-lg whitespace-nowrap text-white/[0.07] uppercase select-none">
          Client Results
        </h2>

        <div className="absolute z-10 size-full max-w-[1100px]">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.client}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              style={{ transform: `translateY(${START_OFFSET * 100}svh)` }}
              className={`absolute left-[6vw] flex min-h-[260px] w-[88vw] flex-col rounded-md bg-[#1c1f23]/95 p-7 sm:p-8 will-change-transform lg:w-[420px] ${
                SLOT_POSITIONS[index % SLOT_POSITIONS.length]
              }`}
            >
              <header className="mb-4 flex items-center gap-4 border-b border-line pb-4">
                <Image
                  src={testimonial.logo}
                  alt=""
                  width={44}
                  height={44}
                  className="media-locked size-11 rounded object-cover ring-1 ring-white/10"
                />
                <h3 className="text-[1.2rem] text-white">
                  {testimonial.client}
                </h3>
              </header>
              <blockquote className="mb-16 text-[1rem] leading-relaxed sm:text-[1.05rem] text-white/75">
                {testimonial.quote}
              </blockquote>
              <footer className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-5">
                <StarRating />
                <p className="flex items-center gap-1.5 text-sm text-white/55">
                  <svg viewBox="0 0 20 20" aria-hidden className="size-3.5 shrink-0 fill-current">
                    <path d="M10 1.5a6 6 0 0 0-6 6c0 4.4 6 11 6 11s6-6.6 6-11a6 6 0 0 0-6-6zm0 8.2a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4z" />
                  </svg>
                  {testimonial.location}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
