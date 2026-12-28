"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import {
  googleReviewsProfile,
  testimonials,
  type Testimonial,
} from "@/data/testimonials";

const MARQUEE_DURATION_MS = 240_000;
const CARD_GAP_PX = 22;

function GoogleMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function ReviewCard({ review }: { review: Testimonial }) {
  return (
    <article className="relative flex w-[320px] min-h-[320px] shrink-0 flex-col overflow-hidden rounded-[8px] border border-[#e1eaf2] bg-white px-5 py-5 shadow-[0_10px_26px_rgba(31,67,96,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#bad4e8] hover:shadow-[0_14px_32px_rgba(31,67,96,0.14)] sm:w-[388px] sm:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1976d2] to-[#18a875]"
      />
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#e4edf5] bg-[#176fb3] text-base font-semibold text-white shadow-[0_4px_12px_rgba(31,67,96,0.12)]"
        >
          {initials(review.name)}
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-[15px] font-semibold text-[#102a43]">
            {review.name}
          </h3>
          <div className="mt-0.5 flex items-center gap-1.5 whitespace-nowrap text-xs text-[#60758a]">
            <span>{review.date}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-medium">
              <GoogleMark className="h-3.5 w-3.5" />
              {review.source ?? "Google"}
            </span>
          </div>
        </div>
      </div>

      <div
        className="mt-4 flex items-center gap-2 border-t border-[#edf2f6] pt-3"
        aria-label={`${review.rating.toFixed(1)} out of 5 stars`}
      >
        <span className="flex items-center gap-0.5" aria-hidden="true">
          {Array.from({ length: review.rating }).map((_, index) => (
            <Star
              key={index}
              className="h-[18px] w-[18px] fill-[#ffc107] text-[#ffc107]"
            />
          ))}
        </span>
        <span className="text-xs font-semibold text-[#3b5063]">
          {review.rating.toFixed(1)}
        </span>
      </div>

      <blockquote
        title={review.quote}
        className="mt-3 line-clamp-6 whitespace-pre-line text-[0.93rem] leading-[1.55] text-[#263b4d]"
      >
        {review.quote}
      </blockquote>
    </article>
  );
}

export function GoogleReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const reducedMotionOffset = useRef(0);
  const reviews = testimonials;

  const stepMarquee = (direction: -1 | 1) => {
    const track = trackRef.current;
    const group = groupRef.current;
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
    <section className="content-deferred overflow-hidden bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-8">
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#102a43] sm:text-[2rem]">
            Read our Google reviews
          </h2>
          <p className="mt-2 text-[0.95rem] leading-7 text-[#60758a]">
            Real feedback from travellers who toured Nepal with Majestic Rentals.
          </p>
        </div>

        <div className="review-marquee-wrap relative mt-9 mx-auto max-w-[1240px]">
          <div className="review-marquee">
            <div
              ref={trackRef}
              className="review-marquee__track"
              style={{ animationDuration: `${MARQUEE_DURATION_MS}ms` }}
            >
              <div ref={groupRef} className="review-marquee__group">
                {reviews.map((review) => (
                  <ReviewCard key={review.name} review={review} />
                ))}
              </div>
              <div className="review-marquee__group" aria-hidden="true">
                {reviews.map((review) => (
                  <ReviewCard key={`copy-${review.name}`} review={review} />
                ))}
              </div>
            </div>
          </div>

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
        </div>

        <div className="mx-auto mt-8 max-w-[1240px]">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#5a7084]">
          <p>
            More verified reviews on{" "}
            <Link
              href="/reviews"
              className="font-semibold text-[#0867b2] hover:text-[#064e87] hover:underline"
            >
              our review policy
            </Link>{" "}
            and{" "}
            <a
              href={googleReviewsProfile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#0867b2] hover:text-[#064e87] hover:underline"
            >
              Google
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            .
          </p>
          <a
            href={googleReviewsProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full bg-[#2561c4] px-5 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(37,97,196,0.45)] transition-colors hover:bg-[#143A77] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143A77] focus-visible:ring-offset-2"
          >
            View all {googleReviewsProfile.count} Google reviews
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      </div>
    </section>
  );
}
