import Image from "next/image";
import Link from "next/link";
import { FleetMarqueeControls } from "@/components/fleet-marquee-controls";
import {
  formatNpr,
  packageStartingPriceNpr,
  type TourPackage,
} from "@/data/packages";

const PACKAGE_CONTAINER_ID = "package-marquee";

/** Server-rendered tour package row matching the fleet moving row. */
export function PackageMarquee({ packages }: { packages: TourPackage[] }) {
  const loop = [...packages, ...packages];

  return (
    <div id={PACKAGE_CONTAINER_ID} className="relative mt-10">
      <FleetMarqueeControls
        containerId={PACKAGE_CONTAINER_ID}
        label="tour packages"
      />

      <div
        data-fleet-track=""
        className="flex gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {loop.map((tourPackage, index) => (
          <Link
            key={`${tourPackage.slug}-${index}`}
            href={`/tour-packages/${tourPackage.slug}`}
            className="group w-[260px] shrink-0 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-colors hover:border-navy-300 sm:w-[300px] lg:w-[320px]"
          >
            <div
              className="package-marquee__media relative aspect-[4/3] overflow-hidden bg-navy-100"
              data-duration={tourPackage.duration}
            >
              <Image
                src={tourPackage.image}
                alt={tourPackage.imageAlt}
                fill
                sizes="320px"
                quality={50}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4">
              <p className="text-base font-bold tracking-[-0.01em] text-navy-950">
                {tourPackage.name}
              </p>
              <p className="mt-2 text-sm font-bold text-[#b23300]">
                From {formatNpr(packageStartingPriceNpr(tourPackage))}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
                View itinerary
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
