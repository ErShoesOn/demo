"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Small interactive controller for the server-rendered fleet row. */
export function FleetMarqueeControls({
  containerId,
  label = "fleet",
}: {
  containerId: string;
  label?: string;
}) {
  const pausedRef = useRef(false);
  const resumeTimer = useRef<number | null>(null);

  const setPausedBoth = (value: boolean) => {
    pausedRef.current = value;
  };

  useEffect(() => {
    const container = document.getElementById(containerId);
    const el = container?.querySelector<HTMLElement>("[data-fleet-track]");
    if (!container || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const step = () => {
      if (!pausedRef.current) {
        const max = el.scrollWidth / 2;
        if (max > 0) {
          if (el.scrollLeft >= max) {
            el.scrollLeft = 0;
          } else {
            el.scrollLeft += 0.7;
          }
        }
      }
      raf = window.requestAnimationFrame(step);
    };
    const start = () => {
      if (!raf) raf = window.requestAnimationFrame(step);
    };
    const stop = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    };

    const pause = () => setPausedBoth(true);
    const resume = () => {
      if (resumeTimer.current) return;
      setPausedBoth(false);
    };
    container.addEventListener("mouseenter", pause);
    container.addEventListener("mouseleave", resume);
    container.addEventListener("focusin", pause);
    container.addEventListener("focusout", resume);

    // Only animate while the marquee is near the viewport so the initial
    // render and hero interaction stay free of background main-thread work.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      stop();
      container.removeEventListener("mouseenter", pause);
      container.removeEventListener("mouseleave", resume);
      container.removeEventListener("focusin", pause);
      container.removeEventListener("focusout", resume);
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, [containerId]);

  const nudge = (dir: -1 | 1) => {
    const container = document.getElementById(containerId);
    const el = container?.querySelector<HTMLElement>("[data-fleet-track]");
    if (!el) return;
    setPausedBoth(true);
    const max = el.scrollWidth / 2;
    if (dir === 1 && el.scrollLeft >= max - 340) {
      el.scrollLeft = 0;
    } else if (dir === -1 && el.scrollLeft <= 0) {
      el.scrollLeft = max;
    }
    el.scrollBy({ left: dir * 340, behavior: "smooth" });
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      resumeTimer.current = null;
      setPausedBoth(false);
    }, 1800);
  };

  return (
    <div className="mb-4 flex justify-end gap-2">
      <button
        type="button"
        aria-label={`Scroll ${label} left`}
        onClick={() => nudge(-1)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 bg-white text-navy-900 shadow-sm transition-colors hover:border-navy-400 hover:bg-navy-50"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={`Scroll ${label} right`}
        onClick={() => nudge(1)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 bg-white text-navy-900 shadow-sm transition-colors hover:border-navy-400 hover:bg-navy-50"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
