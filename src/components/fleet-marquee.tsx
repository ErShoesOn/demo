import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FleetMarqueeControls } from "@/components/fleet-marquee-controls";
import type { VehicleCategory } from "@/data/vehicles";

const FLEET_CONTAINER_ID = "fleet-marquee";

/** Server-rendered fleet row: only the tiny scroll controller hydrates. */
export function FleetMarquee({ vehicles }: { vehicles: VehicleCategory[] }) {
  const loop = [...vehicles, ...vehicles];

  return (
    <div id={FLEET_CONTAINER_ID} className="relative mt-10">
      <FleetMarqueeControls containerId={FLEET_CONTAINER_ID} />

      <div
        data-fleet-track=""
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
                  quality={50}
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
