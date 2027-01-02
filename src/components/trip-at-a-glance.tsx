import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Users } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import {
  capacityGuide,
  capacityNote,
  pickupAreas,
  sampleTrips,
} from "@/data/trip-planner";

type TripAtAGlanceProps = {
  showPickupAreas?: boolean;
  showCapacities?: boolean;
  showSampleTrips?: boolean;
};

export function TripAtAGlance({
  showPickupAreas = true,
  showCapacities = true,
  showSampleTrips = true,
}: TripAtAGlanceProps = {}) {
  return (
    <div className="mt-16 space-y-14 border-t border-navy-100 pt-14">
      {showPickupAreas ? (
        <div>
          <SectionHeading
            eyebrow="Pickup areas"
            title="Where we can meet you"
            description="Door-to-door pickup from the airport, your hotel or an address in the Kathmandu Valley, with outstation pickups arranged on request."
          />
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {pickupAreas.map(({ title, detail, examples }) => (
              <div
                key={title}
                className="rounded-2xl border border-navy-100 bg-white p-5 shadow-[0_8px_22px_rgba(26,72,108,0.05)]"
              >
                <MapPin className="h-5 w-5 text-gold-700" aria-hidden="true" />
                <h3 className="mt-3 text-base font-bold text-navy-950">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{detail}</p>
                <p className="mt-3 text-xs font-semibold text-[#143A77]">
                  {examples}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {showCapacities ? (
        <div>
          <SectionHeading
            eyebrow="Vehicle capacities"
            title="Choose the right space for your group"
            description="A practical seating and luggage guide across our vehicle categories."
          />
          <div className="mt-7 overflow-x-auto rounded-2xl border border-navy-100 bg-white shadow-[0_8px_22px_rgba(26,72,108,0.05)]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-navy-950 text-white">
                <tr>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-[0.1em]"
                  >
                    Category
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-center text-xs font-bold uppercase tracking-[0.1em]"
                  >
                    Seats
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-center text-xs font-bold uppercase tracking-[0.1em]"
                  >
                    Luggage
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-[0.1em]"
                  >
                    Example models
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {capacityGuide.map(({ category, seats, luggage, examples }) => (
                  <tr key={category}>
                    <th
                      scope="row"
                      className="px-5 py-3.5 font-semibold text-navy-950"
                    >
                      {category}
                    </th>
                    <td className="px-5 py-3.5 text-center font-semibold text-[#143A77]">
                      {seats}
                    </td>
                    <td className="px-5 py-3.5 text-center font-semibold text-[#143A77]">
                      {luggage}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs leading-6 text-slate-600">
            <Users className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-700" aria-hidden="true" />
            {capacityNote}
          </p>
        </div>
      ) : null}

      {showSampleTrips ? (
        <div>
          <SectionHeading
            eyebrow="Sample routes & travel times"
            title="Real roads, realistic journey times"
            description="Starting prices for a Sedan / EV, typical distances and driving times on our most requested routes."
          />
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sampleTrips.map((trip) => (
              <Link
                key={trip.title}
                href={trip.href}
                className="group overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-[0_8px_22px_rgba(26,72,108,0.05)] transition-colors hover:border-navy-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-100">
                  <Image
                    src={trip.image}
                    alt={trip.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    quality={60}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#b23300] shadow-sm">
                    {trip.startingPrice}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-navy-950">
                    {trip.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {trip.caption}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-navy-700">
                    <span>{trip.distanceOrArea}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
                      {trip.travelTime}
                    </span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy-900">
                    Route details
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-500">
            Travel times are planning estimates; traffic, road works and weather
            can change them. Route and destination photographs show real places in
            Nepal and are credited on our{" "}
            <Link
              href="/photography-credits"
              className="font-semibold text-[#143A77] underline underline-offset-2 hover:text-[#cc3c00]"
            >
              Photography Credits
            </Link>{" "}
            page.
          </p>
        </div>
      ) : null}
    </div>
  );
}
