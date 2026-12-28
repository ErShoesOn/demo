"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { VehicleCategory } from "@/data/vehicles";

export function FleetMarquee({ vehicles }: { vehicles: VehicleCategory[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const resumeTimer = useRef<number | null>(null);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, []);

  const nudge = (dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    setPaused(true);
    pausedRef.current = true;
    const max = el.scrollWidth / 2;
    if (dir === 1 && el.scrollLeft >= max - 340) {
      el.scrollLeft = 0;
    } else if (dir === -1 && el.scrollLeft <= 0) {
      el.scrollLeft = max;
    }
    el.scrollBy({ left: dir * 340, behavior: "smooth" });
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      setPaused(false);
      pausedRef.current = false;
    }, 1800);
  };

  const loop = [...vehicles, ...vehicles];

  return (
    <div
      className="relative mt-10"
      onMouseEnter={() => {
        setPaused(true);
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        setPaused(false);
        pausedRef.current = false;
      }}
      onFocusCapture={() => {
        setPaused(true);
        pausedRef.current = true;
      }}
      onBlurCapture={() => {
        setPaused(false);
        pausedRef.current = false;
      }}
    >
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          aria-label="Scroll fleet left"
          onClick={() => nudge(-1)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 bg-white text-navy-900 shadow-sm transition-colors hover:border-navy-400 hover:bg-navy-50"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Scroll fleet right"
          onClick={() => nudge(1)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 bg-white text-navy-900 shadow-sm transition-colors hover:border-navy-400 hover:bg-navy-50"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={ref}
        className="flex gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {loop.map((vehicle, index) => (
          <Link
            key={`${vehicle.slug}-${index}`}
            href={`/fleet/${vehicle.slug}`}
            className="group w-[260px] shrink-0 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-colors hover:border-navy-300 sm:w-[300px] lg:w-[320px]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-navy-100">
              {vehicle.image ? (
                <Image
                  src={vehicle.image}
                  alt={vehicle.imageAlt || vehicle.name}
                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-navy-50 px-4 text-center text-sm font-semibold text-navy-700">
                  {vehicle.name}
                </div>
              )}
            </div>
            <div className="p-4">
              <p className="text-base font-bold tracking-[-0.01em] text-navy-950">
                {vehicle.name}
              </p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
                View details
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
