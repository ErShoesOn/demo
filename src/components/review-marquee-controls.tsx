"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MARQUEE_DURATION_MS = 240_000;
const CARD_GAP_PX = 22;

/** Small interactive controller for the server-rendered reviews marquee. */
export function ReviewMarqueeControls({ containerId }: { containerId: string }) {
  const reducedMotionOffset = useRef(0);

  const stepMarquee = (direction: -1 | 1) => {
    const container = document.getElementById(containerId);
    const track =
      container?.querySelector<HTMLElement>("[data-review-track]") ?? null;
    const group =
      container?.querySelector<HTMLElement>("[data-review-group]") ?? null;
    if (!track || !group) return;

    const animation = track.getAnimations()[0];
    const groupWidth = group.getBoundingClientRect().width;
    const cardWidth =
      group.querySelector("article")?.getBoundingClientRect().width ?? 388;
    const stepPx = cardWidth + CARD_GAP_PX;

    if (!animation) {
      reducedMotionOffset.current += direction * stepPx;
      track.style.transform = `translateX(${reducedMotionOffset.current}px)`;
      return;
    }
    if (!groupWidth) return;

    const stepTime = (stepPx / groupWidth) * MARQUEE_DURATION_MS;
    const current =
      typeof animation.currentTime === "number" ? animation.currentTime : 0;
    animation.currentTime =
      (((current + direction * stepTime) % MARQUEE_DURATION_MS) +
        MARQUEE_DURATION_MS) %
      MARQUEE_DURATION_MS;
  };

  const arrowClass =
    "absolute top-1/2 z-10 inline-flex h-[42px] w-[42px] -translate-y-1/2 items-center justify-center rounded-full border border-[#d6e3ee] bg-white/95 text-[#143A77] shadow-[0_8px_20px_rgba(31,67,96,0.16)] opacity-90 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3476E1] focus-visible:ring-offset-2";

  return (
    <>
      <button
        type="button"
        onClick={() => stepMarquee(-1)}
        aria-label="Previous reviews"
        className={`${arrowClass} left-2 sm:left-0`}
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => stepMarquee(1)}
        aria-label="Next reviews"
        className={`${arrowClass} right-2 sm:right-0`}
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </>
  );
}
