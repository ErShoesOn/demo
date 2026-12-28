import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ReviewMarqueeControls } from "@/components/review-marquee-controls";
import {
  googleReviewsProfile,
  testimonials,
  type Testimonial,
} from "@/data/testimonials";

const MARQUEE_DURATION_MS = 240_000;
const REVIEWS_CONTAINER_ID = "reviews-marquee";

// Five filled stars combined into one SVG path to keep the server-rendered
// marquee's DOM compact (important for style/layout cost on mobile).
const STAR_POINTS: [number, number][] = [
  [10, 1.4],
  [12.58, 6.63],
  [18.35, 7.47],
  [14.18, 11.53],
  [15.16, 17.27],
  [10, 14.67],
  [4.84, 17.27],
  [5.82, 11.53],
  [1.65, 7.47],
  [7.42, 6.63],
];
const STAR_ROW_PATH = Array.from({ length: 5 }, (_, index) => {
  const offset = index * 20;
  return (
    "M" +
    STAR_POINTS.map(
      ([x, y], pointIndex) =>
        `${pointIndex === 0 ? "" : "L"}${x + offset} ${y}`,
    ).join(" ") +
    "Z"
  );
}).join(" ");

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
          <p className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-xs text-[#60758a]">
            <span
              aria-hidden="true"
              className="google-g-badge inline-block h-3.5 w-3.5 shrink-0"
            />
            {review.date} · {review.source ?? "Google"}
          </p>
        </div>
      </div>

      <div
        className="mt-4 flex items-center gap-2 border-t border-[#edf2f6] pt-3"
        aria-label={`${review.rating.toFixed(1)} out of 5 stars`}
      >
        <svg
          viewBox="0 0 100 20"
          className="h-[18px] w-[90px] fill-[#ffc107]"
          aria-hidden="true"
          focusable="false"
        >
          <path d={STAR_ROW_PATH} />
        </svg>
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

/** Server-rendered reviews: only the two arrow buttons hydrate on the client. */
export function GoogleReviewsSection() {
  const reviews = testimonials;

  return (
    <section className="overflow-hidden bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-8">
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#102a43] sm:text-[2rem]">
            Read our Google reviews
          </h2>
          <p className="mt-2 text-[0.95rem] leading-7 text-[#60758a]">
            Real feedback from travellers who toured Nepal with Majestic Rentals.
          </p>
        </div>

        <div
          id={REVIEWS_CONTAINER_ID}
          className="review-marquee-wrap relative mx-auto mt-9 max-w-[1240px]"
        >
          <div className="review-marquee">
            <div
              data-review-track=""
              className="review-marquee__track"
              style={{ animationDuration: `${MARQUEE_DURATION_MS}ms` }}
            >
              <div data-review-group="" className="review-marquee__group">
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

          <ReviewMarqueeControls containerId={REVIEWS_CONTAINER_ID} />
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
