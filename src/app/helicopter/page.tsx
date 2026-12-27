import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { CheckList } from "@/components/check-list";
import { CtaBand } from "@/components/cta-band";
import { ServiceIconMark } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { services, type Service } from "@/data/services";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Helicopter Charter & Pilgrimage Tours in Nepal",
  description:
    "Explore inquiry-led helicopter charter requests with Majestic Rentals, including Gosaikunda and Muktinath helicopter tours from Kathmandu or Pokhara. Availability, flight plan and written quotation confirmed on request.",
  path: "/helicopter",
});

const helicopterServices = services.filter((service) => service.icon === "helicopter");

function HelicopterOfferingCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-colors hover:border-navy-300 focus-within:ring-2 focus-within:ring-gold-500 focus-within:ring-offset-2"
    >
      {service.image ? (
        <div
          className={`relative -mx-6 -mt-6 mb-6 aspect-[16/10] overflow-hidden ${
            service.imageCutout ? "bg-[#143A77]" : "bg-navy-100"
          }`}
        >
          <Image
            src={service.image}
            alt={service.imageAlt ?? service.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={
              service.imageCutout
                ? "object-contain p-5"
                : "object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            }
          />
          {!service.imageCutout ? (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent"
            />
          ) : null}
          {service.priceLabel ? (
            <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-navy-900 shadow-sm">
              {service.priceLabel}
            </span>
          ) : null}
        </div>
      ) : null}
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-900 transition-colors group-hover:bg-navy-100">
        <ServiceIconMark icon={service.icon} className="h-5 w-5" />
      </span>
      <p
        className={`${
          service.image ? "mt-4" : "mt-5"
        } text-[11px] font-bold uppercase tracking-[0.16em] text-gold-700`}
      >
        Charter inquiry
      </p>
      <h3 className="mt-2 text-lg font-bold tracking-[-0.01em] text-navy-950">
        {service.name}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        {service.summary}
      </p>
      <p className="mt-4 text-xs font-medium leading-5 text-navy-700">
        {service.highlights.slice(0, 2).join(" · ")}
      </p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-navy-900">
        View details
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

export default function HelicopterPage() {
  return (
    <>
      <PageHero
        eyebrow="Helicopter services"
        title="Reach Nepal's high places by air."
        description="Inquiry-led helicopter charter requests, including Gosaikunda and Muktinath pilgrimage flights. Flight plans, operator availability, passenger and baggage limits, and a written quotation are confirmed before travel."
        crumbs={[{ label: "Helicopter" }]}
        actions={
          <>
            <ButtonLink href="/contact#inquiry" variant="gold" size="lg">
              Request a helicopter charter
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="light" size="lg">
              Browse all services
            </ButtonLink>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Helicopter offerings"
            title="Choose a destination, or describe your own flight plan."
            description="Indicative private charter prices are shown for Gosaikunda and Muktinath. These are inquiry-based charter options rather than scheduled departures; share your dates, departure point, passenger count and luggage so we can confirm availability and a written quotation."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helicopterServices.map((service) => (
              <HelicopterOfferingCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="How helicopter inquiries work"
                title="Availability and conditions come first."
                description="Every charter is arranged through an operator and depends on weather, air traffic and aviation requirements. We review your requirements and put the confirmed plan in writing before anything is booked."
              />
              <div className="mt-7">
                <CheckList
                  items={[
                    "Share your preferred date, departure city, passenger count and baggage",
                    "We check operator availability, flight plan and landing points",
                    "Weight limits, taxes, permits and any transfers are reviewed up front",
                    "A written quotation and confirmation are provided before travel",
                  ]}
                />
              </div>
            </div>
            <div className="space-y-5">
              <Notice title="Weather dependent">
                Mountain weather can change quickly. Flights may be delayed,
                rescheduled or adjusted, and high-altitude landings such as
                Gosaikunda may be shortened or cancelled for safety.
              </Notice>
              <Notice title="Indicative prices, no live inventory" tone="light">
                The listed prices are indicative private charter prices per
                helicopter. Final pricing, inclusions and aircraft availability
                are confirmed in writing; submitting an inquiry does not reserve
                a helicopter or confirm a flight.
              </Notice>
              <div className="rounded-2xl border border-navy-100 bg-white p-5">
                <p className="text-sm font-bold text-navy-950">
                  Need a car to the airport as well?
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  We can coordinate a chauffeur-driven transfer in Kathmandu or
                  Pokhara alongside your helicopter charter request.
                </p>
                <Link
                  href="/contact#inquiry"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 underline decoration-gold-400 decoration-2 underline-offset-4"
                >
                  Describe your trip
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-navy-100 bg-navy-50/70 p-5">
              <Clock className="h-5 w-5 text-gold-700" aria-hidden="true" />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-500">
                Duration
              </p>
              <p className="mt-1 text-sm leading-6 text-navy-950">
                Gosaikunda and Muktinath flights are typically half-day
                outings; exact timing depends on weather, air traffic and the
                flight plan.
              </p>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-navy-50/70 p-5">
              <MapPin className="h-5 w-5 text-gold-700" aria-hidden="true" />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-500">
                Departure
              </p>
              <p className="mt-1 text-sm leading-6 text-navy-950">
                Kathmandu or Pokhara, depending on the destination and
                operator availability. Other routes can be requested.
              </p>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-navy-50/70 p-5">
              <span
                className="block h-5 w-5 rounded-full border-2 border-gold-700"
                aria-hidden="true"
              />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-500">
                Style
              </p>
              <p className="mt-1 text-sm leading-6 text-navy-950">
                Private charter inquiries coordinated around your group. No
                scheduled group departures or guaranteed aircraft inventory.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ask about a helicopter charter."
        description="Share your destination, preferred date and group size. We will check availability and set out the flight plan and quotation in writing."
        primaryLabel="Check availability"
        primaryHref="/contact#inquiry"
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Helicopter", path: "/helicopter" },
        ])}
      />
    </>
  );
}
