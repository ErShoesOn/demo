import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { CheckList } from "@/components/check-list";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ServiceIconMark } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { services, type Service } from "@/data/services";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Helicopter Charter & Pilgrimage Tours in Nepal",
  description:
    "Inquiry-led helicopter tours and charters in Nepal with Majestic Rentals: Everest Base Camp, Annapurna Base Camp, Gosaikunda from US$ 1,800, Muktinath from US$ 5,000, Rara Lake, Langtang, Lukla and trek exit flights. Availability and written quotation confirmed on request.",
  path: "/helicopter",
});

const helicopterServices = services.filter((service) => service.icon === "helicopter");
const serviceBySlug = new Map(helicopterServices.map((service) => [service.slug, service]));

const featuredServices = [
  "helicopter-charter",
  "gosaikunda-helicopter-tour",
  "muktinath-helicopter-tour",
]
  .map((slug) => serviceBySlug.get(slug))
  .filter((service): service is Service => Boolean(service));

const serviceGroups = [
  {
    eyebrow: "Everest region",
    title: "Everest region helicopter tours",
    description:
      "High-altitude flights toward Everest Base Camp, Kala Patthar, Gokyo Lake and Everest View Hotel, plus photography and full-day luxury itineraries.",
    slugs: [
      "everest-base-camp-helicopter-tour",
      "everest-helicopter-tour-kala-patthar-landing",
      "helicopter-to-everest-view-hotel",
      "everest-base-camp-and-gokyo-lake-helicopter-tour",
      "everest-photography-tour",
      "luxury-helicopter-tour-in-nepal",
    ],
  },
  {
    eyebrow: "Himalaya & pilgrimage",
    title: "Annapurna, Langtang, Rara and pilgrimage flights",
    description:
      "Mountain flights and sacred-site charters across Nepal, including Annapurna Base Camp, Langtang, Damodar Kunda, Kailash Manasarovar and Rara Lake.",
    slugs: [
      "annapurna-base-camp-helicopter-tour",
      "langtang-helicopter-tour",
      "damodar-kunda-darshan",
      "kailash-manasarovar-yatra",
      "rara-lake-helicopter-tour",
    ],
  },
  {
    eyebrow: "Transfers & trek exits",
    title: "Helicopter transfers and trek exit flights",
    description:
      "Flights between Kathmandu, Lukla, Namche and Everest region trailheads, plus direct helicopter exits from Gorakshep, Gokyo, Dingboche, Lobuche and Pheriche.",
    slugs: [
      "kathmandu-to-lukla-helicopter",
      "lukla-to-namche",
      "lukla-to-base-camp-helicopter",
      "gorakshep-to-lukla-helicopter",
      "gokyo-to-lukla-helicopter",
      "dingboche-to-lukla-helicopter-flight",
      "lobuche-to-lukla-helicopter-flight",
      "gorakshep-to-kathmandu-helicopter-flight",
      "pheriche-to-kathmandu-by-helicopter",
    ],
  },
];

const helicopterFaqs = [
  {
    question: "How much does the Gosaikunda helicopter tour cost?",
    answer:
      "The indicative private charter price is US$ 1,800 per helicopter from Kathmandu. Final pricing, taxes, national park permits, passenger and baggage limits, and operator availability are confirmed in a written quotation before booking.",
  },
  {
    question: "How much does the Muktinath helicopter tour cost?",
    answer:
      "The indicative private charter price is US$ 5,000 per helicopter from Kathmandu or Pokhara. Final pricing, taxes, permits, passenger and baggage limits, and operator availability are confirmed in a written quotation before booking.",
  },
  {
    question: "How much does the Everest Base Camp helicopter tour cost?",
    answer:
      "Indicative pricing starts at US$ 5,299 per helicopter for a private charter, or US$ 1,399 per person for a shared-seat place when available. Final pricing and inclusions are confirmed in a written quotation.",
  },
  {
    question: "What helicopter tours and flights can I inquire about?",
    answer:
      "We handle inquiries for helicopter charters across Nepal, including Everest Base Camp, Kala Patthar, Annapurna Base Camp, Gosaikunda, Muktinath, Langtang, Rara Lake, Damodar Kunda, Kailash Manasarovar, photography and luxury tours, plus Kathmandu–Lukla flights and Everest region trek exit flights.",
  },
  {
    question: "Can I request a shared seat or a private helicopter?",
    answer:
      "Both can be requested. Where a per-person price is listed, it is an indicative shared-charter price available only when places on a shared flight exist. Private charters per helicopter are quoted separately. No departure is guaranteed until confirmed in writing.",
  },
  {
    question: "Are helicopter prices and aircraft availability guaranteed online?",
    answer:
      "No. Prices shown are indicative starting prices, and aircraft availability is not live. Weather, air traffic, weight limits and operator conditions apply; submitting an inquiry does not reserve a helicopter or confirm a flight.",
  },
];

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
            <span className="absolute bottom-3 left-3 right-3 w-fit rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-navy-900 shadow-sm">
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
        description="Inquiry-led helicopter tours, pilgrimage flights, transfers and trek exits across Nepal. Flight plans, operator availability, passenger and baggage limits, and a written quotation are confirmed before travel."
        crumbs={[{ label: "Helicopter" }]}
        actions={
          <ButtonLink href="/contact#inquiry" variant="gold" size="lg">
            Request a helicopter charter
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Helicopter offerings"
            title="Choose a destination, or describe your own flight plan."
            description="Indicative prices are shown for Gosaikunda and Muktinath, and across the helicopter tours and transfers below. These are inquiry-based charter options rather than guaranteed scheduled departures; share your dates, departure point, passenger count and luggage so we can confirm availability and a written quotation."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <HelicopterOfferingCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {serviceGroups.map((group, index) => {
        const groupServices = group.slugs
          .map((slug) => serviceBySlug.get(slug))
          .filter((service): service is Service => Boolean(service));

        return (
          <section
            key={group.title}
            className={`${
              index % 2 === 0
                ? "border-t border-navy-100 bg-navy-50/60"
                : "bg-white"
            } py-16 sm:py-20`}
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <SectionHeading
                eyebrow={group.eyebrow}
                title={group.title}
                description={group.description}
              />
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {groupServices.map((service) => (
                  <HelicopterOfferingCard key={service.slug} service={service} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="border-t border-navy-100 bg-white py-16 sm:py-20">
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
                The listed prices are indicative starting prices per helicopter
                or per person as labelled, including shared-seat prices where
                stated. Final pricing, inclusions and aircraft availability are
                confirmed in writing; submitting an inquiry does not reserve a
                helicopter or confirm a flight.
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

      <section className="border-t border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-navy-100 bg-white p-5">
              <Clock className="h-5 w-5 text-gold-700" aria-hidden="true" />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-500">
                Duration
              </p>
              <p className="mt-1 text-sm leading-6 text-navy-950">
                Flight times range from short mountain hops to full-day tours;
                exact timing depends on weather, air traffic and the flight
                plan.
              </p>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-white p-5">
              <MapPin className="h-5 w-5 text-gold-700" aria-hidden="true" />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-500">
                Departure
              </p>
              <p className="mt-1 text-sm leading-6 text-navy-950">
                Kathmandu, Pokhara or Everest region airstrips such as Lukla,
                depending on the itinerary and operator availability. Other
                routes can be requested.
              </p>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-white p-5">
              <span
                className="block h-5 w-5 rounded-full border-2 border-gold-700"
                aria-hidden="true"
              />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-500">
                Style
              </p>
              <p className="mt-1 text-sm leading-6 text-navy-950">
                Private helicopter charters and shared-seat places when
                available. No scheduled departures or guaranteed aircraft
                inventory.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Helicopter FAQs"
            title="Common questions about helicopter charters in Nepal"
            description="Direct answers on indicative prices, shared seats, flight types and how charter inquiries are confirmed."
          />
          <div className="mt-8">
            <FaqList items={helicopterFaqs} />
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
        data={[
          faqSchema(helicopterFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Helicopter", path: "/helicopter" },
          ]),
        ]}
      />
    </>
  );
}
