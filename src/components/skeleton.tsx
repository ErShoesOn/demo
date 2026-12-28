import type { ReactNode } from "react";

/**
 * Lightweight, repeating skeleton placeholders used by route-level loading.tsx
 * files. Shapes mirror the real layouts so navigation feels immediate without
 * shipping extra JavaScript or blocking the initial HTML response.
 */

export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-block rounded-lg ${className}`}
    />
  );
}

function SkeletonShell({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="min-h-[60vh] bg-white"
    >
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

function HeroSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div className="skeleton-dark bg-navy-950">
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 ${
          compact ? "py-12 sm:py-16" : "py-20 sm:py-24"
        }`}
      >
        <Skeleton className="h-3 w-32 rounded-full" />
        <Skeleton className="mt-6 h-10 w-full max-w-xl rounded-xl sm:h-14" />
        <Skeleton className="mt-3 h-10 w-3/4 max-w-lg rounded-xl sm:h-14" />
        <Skeleton className="mt-6 h-4 w-full max-w-2xl rounded" />
        <Skeleton className="mt-2.5 h-4 w-4/5 max-w-xl rounded" />
        <div className="mt-8 flex gap-3">
          <Skeleton className="h-12 w-40 rounded-full" />
          <Skeleton className="h-12 w-36 rounded-full" />
        </div>
      </div>
    </div>
  );
}

function CardSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-navy-100 bg-white ${className}`}>
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="mt-3 h-3.5 w-full" />
        <Skeleton className="mt-2 h-3.5 w-2/3" />
      </div>
    </div>
  );
}

function GridSkeleton({ count = 6, cols = "sm:grid-cols-2 lg:grid-cols-3" }) {
  return (
    <div className={`grid gap-5 ${cols}`}>
      {Array.from({ length: count }, (_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function HomePageSkeleton() {
  return (
    <SkeletonShell label="Loading Majestic Rentals homepage">
      <HeroSkeleton />
      <div className="bg-[#F5F9FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="mt-4 h-9 w-72 max-w-full" />
          <Skeleton className="mt-4 h-4 w-full max-w-2xl" />
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,620px)_minmax(0,1fr)]">
            <Skeleton className="h-[460px] rounded-2xl" />
            <div className="space-y-4">
              <Skeleton className="h-7 w-64 max-w-full" />
              {Array.from({ length: 4 }, (_, i) => (
                <Skeleton key={i} className="h-16 rounded-[10px]" />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Skeleton className="h-8 w-72 max-w-full" />
          <div className="mt-10 flex gap-5 overflow-hidden">
            {Array.from({ length: 4 }, (_, i) => (
              <CardSkeleton key={i} className="w-[260px] shrink-0 sm:w-[300px]" />
            ))}
          </div>
        </div>
      </div>
      <div className="border-y border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Skeleton className="mx-auto h-8 w-80 max-w-full" />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="flex flex-col items-center">
                <Skeleton className="h-20 w-20 rounded-full bg-white" />
                <Skeleton className="mt-6 h-5 w-32" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GridSkeleton count={3} />
        </div>
      </div>
    </SkeletonShell>
  );
}

export function PageSkeleton() {
  return (
    <SkeletonShell label="Loading page content">
      <HeroSkeleton compact />
      <div className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-y border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GridSkeleton count={6} />
        </div>
      </div>
    </SkeletonShell>
  );
}

export function DetailPageSkeleton() {
  return (
    <SkeletonShell label="Loading details">
      <HeroSkeleton compact />
      <div className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-4">
              <Skeleton className="h-8 w-64 max-w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
            </div>
            <div className="space-y-4 rounded-2xl border border-navy-100 bg-navy-50/70 p-6">
              <Skeleton className="h-6 w-44" />
              {Array.from({ length: 5 }, (_, i) => (
                <Skeleton key={i} className="h-10 w-full rounded-xl bg-white" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </SkeletonShell>
  );
}

export function ContactPageSkeleton() {
  return (
    <SkeletonShell label="Loading contact form">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <Skeleton className="h-3 w-40" />
        <Skeleton className="mt-6 h-10 w-80 max-w-full" />
        <Skeleton className="mt-3 h-4 w-full max-w-xl" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <Skeleton className="h-[540px] rounded-2xl" />
          <div className="space-y-4">
            {Array.from({ length: 4 }, (_, i) => (
              <Skeleton key={i} className="h-24 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    </SkeletonShell>
  );
}
